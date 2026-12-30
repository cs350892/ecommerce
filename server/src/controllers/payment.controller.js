import * as paymentService from "../services/payment.service.js"

export const createPaymentIntent = async (req, res) => {

    const { amount, email } = req.body;

    const paymentIntent = await paymentService.createPaymentIntent({
        amount,
        email
    });

    return res.status(200).json(paymentIntent);

}