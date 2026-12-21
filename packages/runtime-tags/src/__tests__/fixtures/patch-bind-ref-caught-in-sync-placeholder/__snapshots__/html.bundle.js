// tags/child.marko
const $template = "<button class=hold>hold <!></button>";
const $walks = " Db%l";
const $setup$1 = [[], ["b0"]];
_shells({ b: "b !b0; Db%;<button class=hold>hold <!></button>" });
var child_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<button class=hold>hold ${_text_mark($scope0_id, "b", input.label, _write_guard($scope0_reason, 1) * 2, $scope0_reason, 1)}</button>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "b0");
	_scope($scope0_id, { d: input }) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "xd", input, !_server_guard($scope0_reason, 0));
});

// template.marko
function fail() {
	throw new Error("boom");
}
const $setup = [[[
	"Ta",
	"a9",
	"",
	"a6"
], ["Pb", "a15"]], ["a2"]];
_shells({
	a15: "a15;D ;<em> </em>",
	a7: "a7",
	a10: "a10;b%b%;<!><!><!><!>",
	a9: [[[[
		"Ta",
		"a10",
		"a7"
	]]], ";b%;<!><!><!>"],
	a: [$setup, ";b%b%b D ;<!><!><!><button class=call> </button>"],
	a11: "a11;b%;<!><!><!>",
	a13: [[
		[],
		[],
		["a>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks)};${$template}`],
	a14: "a14; ; "
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_items = _updates_from($scope0_reason, 1), $cg__input_items = _client_guard($scope0_reason, 1), $ui__input_show = _unfilled_if($scope0_reason, 0), $cg__input_show = _client_guard($scope0_reason, 0), $wg__input_show = _write_guard($scope0_reason, 0), $wg__input_boom = _write_guard($scope0_reason, 2), $cg__input_boom = _client_guard($scope0_reason, 2), $ui__input_items = _unfilled_if($scope0_reason, 1), $sg__input_items = _server_guard($scope0_reason, 1), $wi__input_show = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_items__closures = /* @__PURE__ */ new Set();
	const $input_show__closures = /* @__PURE__ */ new Set();
	const $input_boom__closures = /* @__PURE__ */ new Set();
	let held = null;
	let shown = "none";
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_try($scope1_id, "a", () => {
			_scope_reason();
			const $scope2_id = _scope_id();
			_if(() => {
				if (input.show) {
					const $scope3_id = _scope_id();
					_for_of(input.items, (item) => {
						const $scope4_id = _scope_id();
						_filled_guard($scope0_reason, 1) && _patch_write($scope4_id, "xd", item?.label, !$sg__input_items);
						_set_scope_reason($uf__input_items << 1 | $uf__input_items << 3);
						const $childScope = _peek_scope_id($scope4_id, "a", 0);
						child_default({
							actions: { read: _bind_resume(() => item.label, "a0", $scope4_id) },
							label: item.label,
							hold: _bind_resume(function(actions) {
								held = actions;
							}, "a1", $scope4_id)
						});
						_patch_child_end();
						_scope($scope4_id, {
							d: item?.label,
							_: _scope_with_id($scope3_id),
							a: _existing_scope($childScope)
						});
					}, "id", $scope3_id, "a", 1, 1, 1, 0, 0, "a13", $scope0_reason, 1);
					_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope3_id, "a5", $cg__input_items);
					_subscribe(_unfilled_if($scope0_reason, 1) && $input_items__closures, _scope($scope3_id, { _: _scope_with_id($scope2_id) }), $cg__input_items && "a5");
					return 0;
				}
			}, $scope2_id, "a", 1, $wg__input_show, 1, 0, 0, ["a11"], $scope0_reason, 0);
			_if(() => {
				if (input.boom) {
					const $scope7_id = _scope_id();
					_html(_text_mark($scope7_id, "a", fail(), 0, 0, 0));
					_scope($scope7_id, {});
					return 0;
				}
			}, $scope2_id, "b", 1, $wg__input_boom, 1, 0, 0, ["a14"], $scope0_reason, 2);
			_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope2_id, "a3", $cg__input_show);
			_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope2_id, "a4", $cg__input_boom);
			_subscribe(_unfilled_if($scope0_reason, 2) && $input_boom__closures, _subscribe(_unfilled_if($scope0_reason, 0) && $input_show__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }), $cg__input_show && "a3", $wg__input_show || $wg__input_boom), $cg__input_boom && "a4", $wg__input_show || $wg__input_boom);
			$wg__input_show || $wg__input_boom || _resume_branch($scope2_id);
		}, void 0, () => {
			_scope_reason();
			_scope_id();
			_html("<strong>caught</strong>");
		}, 0, "a7", "a10");
		_scope($scope1_id, { _: _scope_with_id($scope0_id) });
	}, () => {
		_scope_reason();
		_scope_id();
		_html("<em>loading</em>");
	}, void 0, "a6");
	_await($scope0_id, "b", input.late, (late) => {
		const $scope8_id = _scope_id();
		_html(`<em>${_text_mark($scope8_id, "a", late, _write_guard($scope0_reason, 3), $scope0_reason, 3)}</em>`);
		_scope($scope8_id, {});
	}, 1, 0, 1, $scope0_reason, 3);
	_html(`<button class=call>${_text_mark($scope0_id, "d", shown, 1, 0, 0)}</button>${_el_mark($scope0_id, "c")}`);
	_script($scope0_id, "a2");
	_patch_let($scope0_id, "a8", held);
	_scope($scope0_id, {
		h: $wi__input_show && ($ui__input_show || $ui__input_items) && input.items,
		k: held,
		n: _write_if($scope0_reason, 1) && ($ui__input_items || $ui__input_show) && $input_items__closures,
		m: $wi__input_show && $ui__input_show && $input_show__closures,
		o: _write_if($scope0_reason, 2) && _unfilled_if($scope0_reason, 2) && $input_boom__closures
	}) || _filled_guard($scope0_reason, 1) && $ui__input_show && _patch_write($scope0_id, "xh", input.items, !$sg__input_items) && $cg__input_show && _patch_subscribers($scope0_id, "a12", "h");
}, 1);
