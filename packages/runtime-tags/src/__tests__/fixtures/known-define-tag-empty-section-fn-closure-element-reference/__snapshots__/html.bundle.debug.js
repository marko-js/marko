// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html(`<div></div>${_el_mark($scope0_id, "#div/0")}`);
	const MyButton = { content: _content("__tests__/template.marko/content#0", (input) => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_html(`<button></button>${_el_mark($scope1_id, "#button/0")} `);
		_script($scope1_id, "__tests__/template.marko/effect#1");
		_scope($scope1_id, {
			input_message: input.message,
			_: _scope_with_id($scope0_id)
		}, "__tests__/template.marko", "2:2", { input_message: ["input.message", "2:18"] });
	}, $scope0_id) };
	MyButton.content({ message: "hello" });
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
