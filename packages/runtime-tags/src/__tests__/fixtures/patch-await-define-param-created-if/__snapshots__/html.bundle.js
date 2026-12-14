// template.marko
const $Show_content__walks = "b%c";
const $Show_content__template = "<!><!><!>";
_shells({
	a4: "a4;D%c%;<p><!>:<!></p>",
	a: "a !a5; b%;<button class=open>inc</button><!><!>",
	a3: [[[["a>Pa", "a4"], "a7"]], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($Show_content__walks)};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($Show_content__template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 0), $fg__input_label = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let n = 0;
	_html(`<button class=open>inc</button>${_el_mark($scope0_id, "a")}`);
	const Show = { content: _content("a1", ({ p, label }) => {
		const $scope2_id = _scope_id();
		const $Show_content__label__closures = /* @__PURE__ */ new Set();
		const $scope2_reason = _scope_reason(), $cg__label = _client_guard($scope2_reason, 1), $wg__p = _write_guard($scope2_reason, 0), $wg__label = _write_guard($scope2_reason, 1);
		_await($scope2_id, "a", p, (x) => {
			const $scope3_id = _scope_id();
			_html(`<p>${_text_mark($scope3_id, "a", label, $wg__label, $scope2_reason, 1)}:${_text_mark($scope3_id, "b", x, $wg__p * 2, $scope2_reason, 0)}</p>`);
			$cg__label && _patch_render($scope3_id, "a0");
			_subscribe(_unfilled_if($scope2_reason, 1) && $Show_content__label__closures, _scope($scope3_id, {}), $cg__label && "a0", $wg__p || $wg__label);
			$wg__p || $wg__label || _resume_branch($scope3_id);
		}, 1, 1, 0, 0, $scope2_reason, 0);
		_write_if($scope2_reason, 1) && _scope($scope2_id, { j: (_unfilled_if($scope2_reason, 1) || _unfilled_if($scope0_reason, 0)) && $Show_content__label__closures });
	}, $scope0_id) };
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(2 | _updates_from($scope0_reason, 1) << 3);
			const $childScope = _peek_scope_id($scope1_id, "a", 0);
			Show.content({
				p: Promise.resolve(n),
				label: input.label
			});
			_patch_child_end();
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "a2");
			_scope($scope1_id, {
				_: _scope_with_id($scope0_id),
				a: _existing_scope($childScope)
			});
			return 0;
		}
	}, $scope0_id, "b", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["a3"], $scope0_reason, 0);
	_script($scope0_id, "a5");
	$fg__input_label && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "a2", "f");
	_patch_let($scope0_id, "a6", n);
	_scope($scope0_id, {
		f: _write_if($scope0_reason, 0) && ($ui__input_show || _unfilled_if($scope0_reason, 1)) && input.label,
		g: n
	}) || $fg__input_label && $ui__input_show && _patch_write($scope0_id, "xf", input.label, !_server_guard($scope0_reason, 1));
}, 1);
