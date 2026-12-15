// child.marko
var child_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_n = _write_guard($scope0_reason, 0), $wi__input_n = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_n__closures = /* @__PURE__ */ new Set();
	_portal_class("body", "lazy-open");
	_portal_style_item("body", "--child", "1");
	const $portal_mask = _portal_attr("body", "data-n", input.n);
	_portal_resume($scope0_id, "a0", 1, { "S0": $portal_mask }, $wg__input_n);
	_portal_body("body", () => {
		const $scope1_id = _scope_id();
		_html(`<div class=lazy-modal>Lazy ${_text_mark($scope1_id, "a", input.n, $wg__input_n * 2)}</div>`);
		$wi__input_n && _subscribe($input_n__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), "a1", $wg__input_n);
	}, $scope0_id, "b");
	const $portal_mask2 = _portal_attr("#slot", "data-child", input.n);
	_portal_resume($scope0_id, "a2", $portal_mask2, {
		"S2": "#slot",
		"S1": $portal_mask2
	}, $wg__input_n, "S2");
	_portal_attr("html", "data-lazy", "yes");
	_portal_resume($scope0_id, "a3", 1);
	$wi__input_n && _scope($scope0_id, { h: $input_n__closures });
});

// template.marko
const $Child_withLoadAssets = withLoadAssets(() => child_default, "a", flush, "_a");
var template_default = _template("b", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let n = 1;
	let show = true;
	_portal_class("body", "root");
	_portal_style_item("body", "--base", "1");
	_portal_attr("body", "data-root", "yes");
	_html("<div id=slot></div>");
	const $portal_mask = _portal_attr("#slot", "data-page", n);
	_portal_resume($scope0_id, 0, $portal_mask, {
		"S1": "#slot",
		"S0": $portal_mask
	}, 1, "S1");
	_if(() => {
		{
			const $scope1_id = _scope_id();
			_set_scope_reason(2);
			const $childScope = _peek_scope_id();
			$Child_withLoadAssets({ n });
			_scope($scope1_id, { b: _existing_scope($childScope) });
			return 0;
		}
	}, $scope0_id, "a");
	_html(`<button id=inc>+</button>${_el_mark($scope0_id, "b")}<button id=toggle>Toggle</button>${_el_mark($scope0_id, "c")}`);
	_script($scope0_id, "b0");
	_scope($scope0_id, {
		f: n,
		g: show
	});
}, 1);
