// template.marko
const base = $base;
const alias = base;
function $base(message) {
	return message.toUpperCase() + "!";
}
_resume("__tests__/template.marko/fn/$base#0", $base);
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let fn = alias;
	let message = "Hello";
	_html(`<button>go</button>${_el_mark($scope0_id, "#button/0")}<div>${_text_mark($scope0_id, "#text/1", message)}</div>`);
	_script($scope0_id, "__tests__/template.marko/effect#1");
	_scope($scope0_id, {
		fn,
		message
	}, "__tests__/template.marko", 0, {
		fn: "4:6",
		message: "5:6"
	});
}, 1);
