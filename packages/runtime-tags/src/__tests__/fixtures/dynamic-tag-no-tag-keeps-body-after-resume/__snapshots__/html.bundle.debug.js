// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $count__closures = new Set();
	let count = 0;
	_html(`<button>update</button>${_el_mark($scope0_id, "#button/0")}`);
	_dynamic_tag($scope0_id, "#text/1", input.tag, { class: `count-${count}` }, _content_resume("__tests__/template.marko/content#1", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_html(`<b>${_text_mark($scope1_id, "#text/0", count)}</b>`);
		_subscribe($count__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "3:4"), "__tests__/template.marko/subscribe/count#2");
	}, $scope0_id));
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, {
		input_tag: input.tag,
		count,
		"ClosureScopes:count/7": $count__closures
	}, "__tests__/template.marko", 0, {
		input_tag: ["input.tag"],
		count: "1:6"
	});
}, 1);
