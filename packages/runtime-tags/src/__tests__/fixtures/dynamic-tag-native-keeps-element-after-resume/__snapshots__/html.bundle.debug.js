// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let count = 0;
	_html(`<button>update</button>${_el_mark($scope0_id, "#button/0")}`);
	_dynamic_tag($scope0_id, "#text/1", input.tag, { class: `count-${count}` }, _content_resume("__tests__/template.marko/content#1", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_html("body");
	}, $scope0_id));
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, {
		input_tag: input.tag,
		count
	}, "__tests__/template.marko", 0, {
		input_tag: ["input.tag"],
		count: "1:6"
	});
}, 1);
