// template.marko
function len(data) {
	return data.label.length;
}
_shells({
	a4: "a4",
	a5: "a5 a3!a1;D l b%;<h2> </h2><button>log</button><!><!>",
	a: "a !a7; b%;<button>toggle</button><!><!>",
	a6: [[[[
		"Ta",
		"a5",
		"a4"
	]]], ";b%;<!><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_data = _write_guard($scope0_reason, 2), $ui__input_show = _unfilled_if($scope0_reason, 0), $cg__input_title = _client_guard($scope0_reason, 1), $sg__input_title = _server_guard($scope0_reason, 1), $sg__input_data = _server_guard($scope0_reason, 2), $wi__input_data = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	let $input_data__closures;
	let $input_title__closures;
	const $open__closures = /* @__PURE__ */ new Set();
	let open = true;
	_html(`<button>toggle</button>${_el_mark($scope0_id, "a")}`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			$input_data__closures ||= /* @__PURE__ */ new Set();
			$input_title__closures ||= /* @__PURE__ */ new Set();
			_try($scope1_id, "a", () => {
				_scope_reason();
				const $scope2_id = _scope_id();
				_html(`<h2>${_text_mark($scope2_id, "a", input.title, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</h2><button>log</button>${_el_mark($scope2_id, "b")}`);
				_if(() => {
					{
						const $scope3_id = _scope_id();
						_html(`<p>${_text_mark($scope3_id, "a", len(input.data), $wg__input_data)}</p>`);
						_client_guard($scope0_reason, 2) && _patch_render($scope3_id, "a0");
						_subscribe($wi__input_data && $input_data__closures, _scope($scope3_id, {}), "a0", $wg__input_data);
						return 0;
					}
				}, $scope2_id, "c", 1, 1, 0, 0, 1);
				_script($scope2_id, "a1");
				_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope2_id, "a2", $cg__input_title);
				_subscribe($open__closures, _subscribe(_unfilled_if($scope0_reason, 1) && $input_title__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }), $cg__input_title && "a2"), "a3");
			}, void 0, () => {
				_scope_reason();
				_scope_id();
				_html("caught");
			}, 0, "a4", "a5");
			_scope($scope1_id, { _: _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "b", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["a6"], $scope0_reason, 0);
	_script($scope0_id, "a7");
	_patch_let($scope0_id, "a10", open);
	_scope($scope0_id, {
		f: (!$sg__input_title || $ui__input_show || $input_title__closures) && input.title,
		g: (!$sg__input_data || $ui__input_show || $input_data__closures) && input.data,
		h: open,
		j: $wi__input_data && $input_data__closures,
		i: _write_if($scope0_reason, 1) && $input_title__closures,
		k: $open__closures
	}) || (_filled_guard($scope0_reason, 1) && (!$sg__input_title || $ui__input_show || $input_title__closures) && _patch_write($scope0_id, "xf", input.title, !$sg__input_title) && _client_guard($scope0_reason, 0) && _patch_subscribers($scope0_id, "a8", "f"), _filled_guard($scope0_reason, 2) && (!$sg__input_data || $ui__input_show || $input_data__closures) && _patch_write($scope0_id, "xg", input.data, !$sg__input_data) && _patch_subscribers($scope0_id, "a9", "g"));
}, 1);
