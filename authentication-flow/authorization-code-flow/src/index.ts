import express from 'express';
import session from 'express-session';
import crypto from 'crypto';
import jwt from "jsonwebtoken";

const app = express();

app.use(
  session({
    name: 'fc-session',
    secret: 'super-secret-key', // use env var em produção
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      secure: false, // true apenas com HTTPS
    },
  })
);

app.get("/login", (req, res) => {
    const nonce = crypto.randomBytes(16).toString("base64")
    const state = crypto.randomBytes(16).toString("base64")


    //@ts-expect-error - type mismatch
    req.session.nonce = nonce;
    //@ts-expect-error - type mismatch
    req.session.state = state;
    req.session.save();

    // Valor aleatorio - Sessão do Usuário
    const loginParams = new URLSearchParams({
        client_id: "fc-client",
        redirect_uri: "http://localhost:3000/callback",
        response_type: "code",
        scope: "openid",
        nonce,
        state
    })
    
    const url = `http://localhost:8080/realms/fullcycle-ream/protocol/openid-connect/auth?${loginParams.toString()}`;
    console.log(url);
    res.redirect(url);
});

app.get("/callback", async (req, res) => {
    //@ts-expect-error - type mismatch
    if(req.session.user) {
        return res.redirect("/admin");
    }

    //@ts-expect-error - type mismatch
    if(req.query.state !== req.session.state) {
        // Could be redirected (Not show error!)
        return res.status(401).json({
            message: "Unauthenticated"
        })
    }
    
    console.log(req.query)
    
    const bodyParams = new URLSearchParams({
        client_id: "fc-client",
        grant_type: "authorization_code",
        code: req.query.code as string,
        redirect_uri: "http://localhost:3000/callback",
    })

    const url = "http://localhost:8080/realms/fullcycle-ream/protocol/openid-connect/token";

    const response = await fetch(url, {
        method: "POST",
        headers: {
            'Content-Type': "application/x-www-form-urlencoded",
        },
        body: bodyParams.toString(),
    });

    const result = await response.json();

    console.log(result);

    const payloadAccessToken = jwt.decode(result.access_token) as any;
    const payloadRefreshToken = jwt.decode(result.refresh_token) as any;
    const payloadIdToken = jwt.decode(result.id_token) as any;

    if(
        //@ts-expect-error - type mismatch
        payloadAccessToken!.nonce !== req.session.nonce || 
        //@ts-expect-error - type mismatch
        payloadRefreshToken.nonce !== req.session.nonce ||
        //@ts-expect-error - type mismatch
        payloadIdToken.nonce !== req.session.nonce
    ) {
        return res.status(401).json({
            message: "Unauthenticated"
        })
    }

    console.log(payloadAccessToken)

    //@ts-expect-error - type mismatch
    req.session.user = payloadAccessToken;

    //@ts-expect-error - type mismatch
    req.session.access_token = result.access_token;

    //@ts-expect-error - type mismatch
    req.session.id_token = result.id_token;
    req.session.save()
    res.json(result)
});

app.listen(3000, () => {
    console.log("Listening 3000!")
});
