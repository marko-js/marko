// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let count = 0;
	_html(`<button>update</button>${_el_mark($scope0_id, "a")}`);
	_dynamic_tag($scope0_id, "b", input.tag, { class: `count-${count}` }, _content_resume("a0", () => {
		_scope_id();
		_scope_reason();
		_html("body");
	}, $scope0_id));
	_script($scope0_id, "a1");
	_scope($scope0_id, {
		e: input.tag,
		f: count
	});
}, 1);
