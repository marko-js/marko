// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const Child = { content: _content("__tests__/template.marko/content#2", (input) => {
		const $scope1_id = _scope_id();
		const $el = _el($scope1_id, "__tests__/template.marko/getter/$el#0");
		_scope_reason();
		_html(`<button></button>${_el_mark($scope1_id, "#button/0")}`);
		const $return = $el;
		_script($scope1_id, "__tests__/template.marko/effect/input_onClick#3");
		_scope($scope1_id, { input_onClick: input.onClick }, "__tests__/template.marko", "1:2", { input_onClick: ["input.onClick", "1:15"] });
		return $return;
	}, $scope0_id) };
	let foo = Child.content({ onClick: _resume_scoped(function() {
		foo().innerHTML = "clicked";
	}, "__tests__/template.marko/fn/$onClick#1", $scope0_id) });
	_scope($scope0_id, { foo }, "__tests__/template.marko", 0, { foo: "6:8" });
}, 1);
