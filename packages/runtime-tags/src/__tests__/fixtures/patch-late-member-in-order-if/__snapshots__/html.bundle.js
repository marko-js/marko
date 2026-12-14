// template.marko
_shells({ a: "a !a2; b%;<button>t</button><!><!>" });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_label = _write_guard($scope0_reason, 1), $fg__input_outer = _filled_guard($scope0_reason, 0), $wi__input_label = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let $input_label__closures;
	let open = true;
	_html(`<button>t</button>${_el_mark($scope0_id, "a")}`);
	_if(() => {
		{
			const $scope1_id = _scope_id();
			$input_label__closures ||= /* @__PURE__ */ new Set();
			_await($scope1_id, "a", input.outer, (a) => {
				const $scope2_id = _scope_id();
				_html(`<span>${_text_mark($scope2_id, "a", input.label, $wg__input_label)}</span>`);
				_client_guard($scope0_reason, 1) && _patch_render($scope2_id, "a0");
				_subscribe($wi__input_label && $input_label__closures, _scope($scope2_id, {}), "a0", $wg__input_label);
			}, void 0, 1, 0, 0, $scope0_reason, 0);
			_client_guard($scope0_reason, 0) && _patch_render($scope1_id, "a1");
			_scope($scope1_id, {});
			return 0;
		}
	}, $scope0_id, "b");
	_script($scope0_id, "a2");
	$fg__input_outer && _patch_render($scope0_id, "a1", "e");
	_patch_let($scope0_id, "a4", open);
	_scope($scope0_id, {
		e: input.outer,
		f: input.label,
		g: open,
		i: $wi__input_label && $input_label__closures
	}) || ($fg__input_outer && _patch_write($scope0_id, "xe", input.outer, !_server_guard($scope0_reason, 0)), _filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "xf", input.label, !_server_guard($scope0_reason, 1)) && _patch_subscribers($scope0_id, "a3", "f"));
}, 1);
