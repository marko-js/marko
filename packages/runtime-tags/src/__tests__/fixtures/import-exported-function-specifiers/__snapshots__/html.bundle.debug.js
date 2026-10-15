// tags/handlers.marko
function shout(message) {
	return message.toUpperCase() + "!";
}
var handlers_default = _template("__tests__/tags/handlers.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<div>${_text_mark($scope0_id, "#text/0", input.message, _write_guard($scope0_reason, 0))}</div>`);
	_write_if($scope0_reason, 0) && _scope($scope0_id, {}, "__tests__/tags/handlers.marko", 0);
});

// template.marko
_resume("__tests__/tags/handlers.marko/export/shout#0", shout);
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let loud = shout;
	let quiet = shout;
	let message = "Hello";
	const label = "static";
	_html(`<button>${_escape(label)}</button>${_el_mark($scope0_id, "#button/0")}`);
	_set_scope_reason(2);
	const $childScope = _peek_scope_id();
	handlers_default({ message });
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, {
		loud,
		quiet,
		message,
		"#childScope/2": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, {
		loud: "6:6",
		quiet: "7:6",
		message: "8:6"
	});
}, 1);
