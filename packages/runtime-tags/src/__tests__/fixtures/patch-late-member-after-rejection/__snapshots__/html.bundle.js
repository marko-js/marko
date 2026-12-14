// template.marko
function boom(message) {
	throw new Error(message);
}
_shells({
	a: "a !a4;b%b b%;<!><!><button>t</button><!><!>",
	a1: "a1 !;b%;<!><!><!>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_label = _write_guard($scope0_reason, 2), $fg__input_outer = _filled_guard($scope0_reason, 1), $wi__input_label = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	let $input_label__closures;
	_if(() => {
		if (input.fail) {
			const $scope3_id = _scope_id();
			let x = true;
			_if(() => {
				{
					const $scope4_id = _scope_id();
					_html(`<p>${_escape(boom("client"))}</p>`);
					_scope($scope4_id, {});
					return 0;
				}
			}, $scope3_id, "a", 1, 1, 0, 0, 1);
			_patch_let($scope3_id, "a0", x);
			_scope($scope3_id, {});
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["a1"], $scope0_reason, 0);
	let open = true;
	_html(`<button>t</button>${_el_mark($scope0_id, "b")}`);
	_if(() => {
		{
			const $scope1_id = _scope_id();
			$input_label__closures ||= /* @__PURE__ */ new Set();
			_await($scope1_id, "a", input.outer, (a) => {
				const $scope2_id = _scope_id();
				_html(`<span>${_text_mark($scope2_id, "a", input.label, $wg__input_label)}</span>`);
				_client_guard($scope0_reason, 2) && _patch_render($scope2_id, "a2");
				_subscribe($wi__input_label && $input_label__closures, _scope($scope2_id, {}), "a2", $wg__input_label);
			}, void 0, 1, 0, 0, $scope0_reason, 1);
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "a3");
			_scope($scope1_id, {});
			return 0;
		}
	}, $scope0_id, "c");
	_script($scope0_id, "a4");
	$fg__input_outer && _patch_render($scope0_id, "a3", "g");
	_patch_let($scope0_id, "a6", open);
	_scope($scope0_id, {
		g: input.outer,
		h: input.label,
		i: open,
		k: $wi__input_label && $input_label__closures
	}) || ($fg__input_outer && _patch_write($scope0_id, "xg", input.outer, !_server_guard($scope0_reason, 1)), _filled_guard($scope0_reason, 2) && _patch_write($scope0_id, "xh", input.label, !_server_guard($scope0_reason, 2)) && _patch_subscribers($scope0_id, "a5", "h"));
}, 1);
