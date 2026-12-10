// child.marko
const $template = "<button><!>:<!></button>";
const $walks = " D%c%l";
const $setup = [[], ["a0"]];
_shells({ a: "a !a0; D%c%;<button><!>:<!></button>" });
var child_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let count = 0;
	_html(`<button>${_text_mark($scope0_id, "b", input.label, _write_guard($scope0_reason, 0), $scope0_reason, 0)}:${_text_mark($scope0_id, "c", count, 2)}</button>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "a0");
	_patch_let($scope0_id, "a1", count);
	_scope($scope0_id, { g: count });
});

// template.marko
const $Child_withLoadAssets = withLoadAssets(() => child_default, "a", flush, "_a");
_shells({
	b3: "b3;D ;<p> </p>",
	b: "b; ;<main></main>",
	b2: [[
		[["Pc", "b3"]],
		[],
		["b>", $setup]
	], `;${/*@__PURE__*/ ((_w0) => `b%b/${_w0}&%c`)($walks)};${/*@__PURE__*/ ((_w0) => `<!><!>${_w0}<!><!>`)($template)}`]
});
var template_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_show = _write_guard($scope0_reason, 1), $ui__input_show = _unfilled_if($scope0_reason, 1), $wi__input_show = _write_if($scope0_reason, 1), $fg__input_label = _filled_guard($scope0_reason, 2), $fg__input_later = _filled_guard($scope0_reason, 3), $cg__input_show = _client_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_html("<main>");
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(_updates_from($scope0_reason, 2) << 1);
			const $childScope = _peek_scope_id($scope1_id, "b", 0);
			$Child_withLoadAssets({ label: input.label });
			_patch_child_end();
			_await($scope1_id, "c", input.later, (value) => {
				const $scope2_id = _scope_id();
				_html(`<p>${_text_mark($scope2_id, "a", value, _write_guard($scope0_reason, 3), $scope0_reason, 3)}</p>`);
				_scope($scope2_id, {});
			}, 1, 0, 0, 0, $scope0_reason, 3);
			_client_guard($scope0_reason, 2) && _patch_render($scope1_id, "b0");
			_client_guard($scope0_reason, 3) && _patch_render($scope1_id, "b1");
			_scope($scope1_id, {
				_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id),
				b: _existing_scope($childScope)
			});
			return 0;
		}
	}, $scope0_id, "a", 1, $wg__input_show, 1, 0, 0, ["b2"], $scope0_reason, 1);
	_html(`</main>${_el_mark($scope0_id, "a", $wg__input_show)}`);
	$fg__input_label && $cg__input_show && _patch_render($scope0_id, "b0", "e");
	$fg__input_later && $cg__input_show && _patch_render($scope0_id, "b1", "f");
	_scope($scope0_id, {
		e: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 2)) && input.label,
		f: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 3)) && input.later
	}) || ($fg__input_label && $ui__input_show && _patch_write($scope0_id, "xe", input.label, !_server_guard($scope0_reason, 2)), $fg__input_later && $ui__input_show && _patch_write($scope0_id, "xf", input.later, !_server_guard($scope0_reason, 3)));
}, 1);
