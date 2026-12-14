// template.marko
_shells({ a: "a !a3; b%;<button>t</button><!><!>" });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_label = _write_guard($scope0_reason, 1), $wi__input_label = _write_if($scope0_reason, 1), $wi__input_outer = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let $input_label__closures;
	let $input_outer__closures;
	let open = true;
	_html(`<button>t</button>${_el_mark($scope0_id, "a")}`);
	_if(() => {
		{
			const $scope1_id = _scope_id();
			$input_label__closures ||= /* @__PURE__ */ new Set();
			$input_outer__closures ||= /* @__PURE__ */ new Set();
			_try($scope1_id, "a", () => {
				_scope_reason();
				const $scope2_id = _scope_id();
				_await($scope2_id, "a", input.outer, (a) => {
					const $scope3_id = _scope_id();
					_html(`<span>${_text_mark($scope3_id, "a", input.label, $wg__input_label)}</span>`);
					_client_guard($scope0_reason, 1) && _patch_render($scope3_id, "a0");
					_subscribe($wi__input_label && $input_label__closures, _scope($scope3_id, {}), "a0", $wg__input_label);
				}, void 0, 1, 0, 0, $scope0_reason, 0);
				_client_guard($scope0_reason, 0) && _patch_render($scope2_id, "a1");
				_subscribe($wi__input_outer && $input_outer__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }), "a1", 0);
				_write_guard($scope0_reason, 0) && _resume_branch($scope2_id);
			}, () => {
				_scope_reason();
				_scope_id();
				_html("loading");
			}, void 0, "a2");
			_scope($scope1_id, {});
			return 0;
		}
	}, $scope0_id, "b");
	_script($scope0_id, "a3");
	_patch_let($scope0_id, "a6", open);
	_scope($scope0_id, {
		e: input.outer,
		f: input.label,
		g: open,
		i: $wi__input_label && $input_label__closures,
		h: $wi__input_outer && $input_outer__closures
	}) || (_filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "xe", input.outer, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope0_id, "a4", "e"), _filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "xf", input.label, !_server_guard($scope0_reason, 1)) && _patch_subscribers($scope0_id, "a5", "f"));
}, 1);
