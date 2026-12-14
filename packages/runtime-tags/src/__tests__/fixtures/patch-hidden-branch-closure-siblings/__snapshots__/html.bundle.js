// template.marko
_shells({
	a: "a;b%b%;<!><!><!><!>",
	a3: "a3 !a1; b%;<button class=a>a</button><!><!>",
	a4: "a4 !a6; b%;<button class=b>b</button><!><!>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_label = _write_guard($scope0_reason, 1), $wi__input_label = _write_if($scope0_reason, 1), $cg__input_label = _client_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_label__closures = /* @__PURE__ */ new Set();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			let open = true;
			_html(`<button class=a>a</button>${_el_mark($scope1_id, "a")}`);
			_if(() => {
				{
					const $scope2_id = _scope_id();
					_html(`<span>${_text_mark($scope2_id, "a", input.label, $wg__input_label)}</span>`);
					$cg__input_label && _patch_render($scope2_id, "a0");
					_subscribe($wi__input_label && $input_label__closures, _scope($scope2_id, {}), "a0", $wg__input_label);
					return 0;
				}
			}, $scope1_id, "b", 1, 1, 0, 0, 1);
			_script($scope1_id, "a1");
			_patch_let($scope1_id, "a2", open);
			_scope($scope1_id, {
				c: open,
				_: _scope_with_id($scope0_id)
			});
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["a3"], $scope0_reason, 0);
	_if(() => {
		if (input.other) {
			const $scope3_id = _scope_id();
			let open2 = false;
			_html(`<button class=b>b</button>${_el_mark($scope3_id, "a")}`);
			_if(() => {}, $scope3_id, "b", 1, 1, 0, 0, 1);
			_script($scope3_id, "a6");
			_patch_let($scope3_id, "a7", open2);
			_scope($scope3_id, {
				c: open2,
				_: _scope_with_id($scope0_id)
			});
			return 0;
		}
	}, $scope0_id, "b", 1, _write_guard($scope0_reason, 2), 1, 0, 0, ["a4"], $scope0_reason, 2);
	_scope($scope0_id, {
		f: input.label,
		h: $wi__input_label && $input_label__closures
	}) || _filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "xf", input.label, !_server_guard($scope0_reason, 1)) && _patch_subscribers($scope0_id, "a8", "f");
}, 1);
