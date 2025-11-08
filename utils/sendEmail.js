const sgMail = require("@sendgrid/mail");

sgMail.setApiKey(process.env.SENDGRID_API_KEY);

const sendTaskCompletedEmail = async (task) => {
  const msg = {
    to: "daalbarrerave@ittepic.edu.mx",
    from: "daalbarrerave@ittepic.edu.mx",
    subject: `Tarea completada: ${task.name}`,
    text: `La tarea "${task.name}" ha sido completada.`,
    html: `
      <h2>Tarea completada</h2>
      <p><strong>Nombre:</strong> ${task.name}</p>
      <p><strong>Descripción:</strong> ${task.description}</p>
      <p><strong>Fecha de creación:</strong> ${task.created}</p>
    `,
  };

  try {
    await sgMail.send(msg);
    console.log("Correo enviado exitosamente");
  } catch (error) {
    console.error("Error al enviar el correo:", error);
  }
};

module.exports = { sendTaskCompletedEmail };
