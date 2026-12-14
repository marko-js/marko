// template.marko
const $Panel_content__walks = "b%c";
const $Panel_content__template = "<!><!><!>";
_shells({
	a: `a;${((_w0) => `b/${_w0}&b`)($Panel_content__walks)};${((_w0) => `<!>${_w0}<!>`)($Panel_content__template)}`,
	a3: "a3 !a1; b%;<button>toggle</button><!><!>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	const Panel = { content: _content("a4", ({ label, suffix }) => {
		const $scope1_id = _scope_id(), $scope1_page = _page_render();
		let $Panel_content__label__closures;
		let $Panel_content__suffix__closures;
		const $scope1_reason = _scope_reason(), $wg__label = _write_guard($scope1_reason, 0), $sg__label = _server_guard($scope1_reason, 0), $wi__label = _write_if($scope1_reason, 0);
		_if(() => {
			if ($global$1.show) {
				const $scope2_id = _scope_id();
				$Panel_content__label__closures ||= /* @__PURE__ */ new Set();
				$Panel_content__suffix__closures ||= /* @__PURE__ */ new Set();
				let open = true;
				_html(`<button>toggle</button>${_el_mark($scope2_id, "a")}`);
				_if(() => {
					{
						const $scope3_id = _scope_id();
						_html(`<span>${_text_mark($scope3_id, "a", label, $wg__label)}${_escape(suffix)}</span>`);
						_client_guard($scope1_reason, 0) && _patch_render($scope3_id, "a0");
						_subscribe($wi__label && $Panel_content__label__closures, _scope($scope3_id, {}), "a0", $wg__label);
						return 0;
					}
				}, $scope2_id, "b", 1, 1, 0, 0, 1);
				_script($scope2_id, "a1");
				_patch_let($scope2_id, "a2", open);
				_scope($scope2_id, {
					c: open,
					_: _scope_with_id($scope1_id)
				});
				return 0;
			}
		}, $scope1_id, "a", 1, $scope1_page, 1, 0, 0, ["a3"]);
		_fill_global_subscribe("a5", $scope1_id);
		_scope($scope1_id, {
			d: (!$sg__label || _unfilled_if() || $Panel_content__label__closures) && label,
			e: suffix,
			f: $wi__label && $Panel_content__label__closures
		}) || (_filled_guard($scope1_reason, 0) && (!$sg__label || _unfilled_if() || $Panel_content__label__closures) && _patch_write($scope1_id, "xd", label, !$sg__label) && _patch_subscribers($scope1_id, "a6", "d"), _filled_guard($scope1_reason, 1) && _patch_write($scope1_id, "xe", suffix, 1) && _patch_subscribers($scope1_id, "a7", "e"));
	}, $scope0_id) };
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	Panel.content({
		label: input.label,
		suffix: "!"
	});
	_patch_child_end();
	_scope($scope0_id, { a: _existing_scope($childScope) });
}, 1);
