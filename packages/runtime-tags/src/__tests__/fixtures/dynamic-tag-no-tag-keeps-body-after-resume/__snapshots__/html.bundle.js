// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $count__closures = /* @__PURE__ */ new Set();
	let count = 0;
	_html(`<button>update</button>${_el_mark($scope0_id, "a")}`);
	_dynamic_tag($scope0_id, "b", input.tag, { class: `count-${count}` }, _content_resume("a0", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_html(`<b>${_text_mark($scope1_id, "a", count)}</b>`);
		_subscribe($count__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), "a1");
	}, $scope0_id));
	_script($scope0_id, "a2");
	_scope($scope0_id, {
		e: input.tag,
		f: count,
		h: $count__closures
	});
}, 1);
