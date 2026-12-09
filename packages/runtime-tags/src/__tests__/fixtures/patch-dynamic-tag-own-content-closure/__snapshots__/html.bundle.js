// template.marko
_shells({
	a0: "a0 a3!a1",
	a: "a !a4;b%b D ;<!><!><button> </button>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show__OR__input_label = _unfilled_if($scope0_reason, 0), $fg__input_show = _filled_guard($scope0_reason, 1), $fg__input_label = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $n__closures = /* @__PURE__ */ new Set();
	let n = 0;
	const Content = { content: _content_resume("a0", ({ label }) => {
		const $scope1_id = _scope_id();
		_scope_reason();
		let count = 0;
		_html(`<em>${_text_mark($scope1_id, "b", label, 1, 4, 0)} ${_text_mark($scope1_id, "c", count, 2)} ${_text_mark($scope1_id, "d", n, 2)}</em>${_el_mark($scope1_id, "a")}`);
		_script($scope1_id, "a1");
		_patch_let($scope1_id, "a2", count);
		_subscribe($n__closures, _scope($scope1_id, {
			h: count,
			_: _scope_with_id($scope0_id)
		}), "a3");
	}, $scope0_id) };
	_dynamic_tag($scope0_id, "a", _client_renders($scope0_reason, 0) ? 0 : input.show ? Content : "span", { label: input.label }, 1, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_html(`<button>${_text_mark($scope0_id, "c", n)}</button>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "a4");
	$ui__input_show__OR__input_label && _patch_write($scope0_id, "wi", Content, 1);
	_patch_render($scope0_id, "a5", (($fg__input_show ? " f" : "") + ($fg__input_label ? " g" : "")).slice(1), $scope0_reason, 0);
	_patch_let($scope0_id, "a6", n);
	_scope($scope0_id, {
		f: _write_if($scope0_reason, 2) && $ui__input_show__OR__input_label && input.show,
		g: _write_if($scope0_reason, 1) && $ui__input_show__OR__input_label && input.label,
		h: n,
		i: $ui__input_show__OR__input_label && Content,
		k: $n__closures
	}) || ($fg__input_show && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "xf", input.show, !_server_guard($scope0_reason, 1)), $fg__input_label && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "xg", input.label, !_server_guard($scope0_reason, 2)));
}, 1);
