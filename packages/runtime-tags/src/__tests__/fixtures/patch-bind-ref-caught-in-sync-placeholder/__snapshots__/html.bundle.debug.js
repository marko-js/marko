// tags/child.marko
const $template$1 = "<button class=hold>hold <!></button>";
const $walks$1 = " Db%l";
const $setup$1 = [[], ["__tests__/tags/child.marko/effect#0"]];
_shells({ "__tests__/tags/child.marko": "__tests__/tags/child.marko !__tests__/tags/child.marko/effect#0; Db%;<button class=hold>hold <!></button>" });
var child_default = _template("__tests__/tags/child.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<button class=hold>hold ${_text_mark($scope0_id, "#text/1", input.label, _write_guard($scope0_reason, 1) * 2, $scope0_reason, 1)}</button>${_el_mark($scope0_id, "#button/0")}`);
	_script($scope0_id, "__tests__/tags/child.marko/effect#0");
	_scope($scope0_id, { input }, "__tests__/tags/child.marko", 0, { input: 0 }) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "PatchMarkedWrite:input", input, !_server_guard($scope0_reason, 0));
});

// template.marko
const $template = "<!><!><!><button class=call> </button>";
const $walks = "b%b%b D l";
function fail() {
	throw new Error("boom");
}
const $setup = [[[
	"PatchTryBody:#text/0",
	"__tests__/template.marko/shell#9",
	"",
	"__tests__/template.marko/content#6"
], ["PatchAwaitBody:#text/1", "__tests__/template.marko/shell#15"]], ["__tests__/template.marko/effect#2"]];
_shells({
	"__tests__/template.marko/shell#15": "__tests__/template.marko/shell#15;D ;<em> </em>",
	"__tests__/template.marko/content#7": "__tests__/template.marko/content#7",
	"__tests__/template.marko/shell#10": "__tests__/template.marko/shell#10;b%b%;<!><!><!><!>",
	"__tests__/template.marko/shell#9": [[[[
		"PatchTryBody:#text/0",
		"__tests__/template.marko/shell#10",
		"__tests__/template.marko/content#7"
	]]], ";b%;<!><!><!>"],
	"__tests__/template.marko": [$setup, ";b%b%b D ;<!><!><!><button class=call> </button>"],
	"__tests__/template.marko/shell#11": "__tests__/template.marko/shell#11;b%;<!><!><!>",
	"__tests__/template.marko/shell#13": [[
		[],
		[],
		["#childScope/0>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$1)};${$template$1}`],
	"__tests__/template.marko/shell#14": "__tests__/template.marko/shell#14; ; "
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_items = _updates_from($scope0_reason, 1), $cg__input_items = _client_guard($scope0_reason, 1), $ui__input_show = _unfilled_if($scope0_reason, 0), $cg__input_show = _client_guard($scope0_reason, 0), $wg__input_show = _write_guard($scope0_reason, 0), $wg__input_boom = _write_guard($scope0_reason, 2), $cg__input_boom = _client_guard($scope0_reason, 2), $ui__input_items = _unfilled_if($scope0_reason, 1), $sg__input_items = _server_guard($scope0_reason, 1), $wi__input_show = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_items__closures = new Set();
	const $input_show__closures = new Set();
	const $input_boom__closures = new Set();
	let held = null;
	let shown = "none";
	_try($scope0_id, "#text/0", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_try($scope1_id, "#text/0", () => {
			const $scope2_reason = _scope_reason();
			const $scope2_id = _scope_id();
			_if(() => {
				if (input.show) {
					const $scope3_id = _scope_id();
					_for_of(input.items, (item) => {
						const $scope4_id = _scope_id();
						_filled_guard($scope0_reason, 1) && _patch_write($scope4_id, "PatchMarkedWrite:item_label", item?.label, !$sg__input_items);
						_set_scope_reason($uf__input_items << 1 | $uf__input_items << 3);
						const $childScope = _peek_scope_id($scope4_id, "#childScope/0", 0);
						child_default({
							actions: { read: _bind_resume(() => item.label, "__tests__/template.marko/fn/$actions#0", $scope4_id) },
							label: item.label,
							hold: _bind_resume(function(actions) {
								held = actions;
							}, "__tests__/template.marko/fn/$hold#1", $scope4_id)
						});
						_patch_child_end();
						_scope($scope4_id, {
							item_label: item?.label,
							_: _scope_with_id($scope3_id),
							"#childScope/0": _existing_scope($childScope)
						}, "__tests__/template.marko", "9:8", { item_label: ["item.label", "9:12"] });
					}, "id", $scope3_id, "#text/0", 1, 1, 1, 0, 0, "__tests__/template.marko/shell#13", $scope0_reason, 1);
					_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope3_id, "__tests__/template.marko/subscribe/input_items#5", $cg__input_items);
					_subscribe(_unfilled_if($scope0_reason, 1) && $input_items__closures, _scope($scope3_id, { _: _scope_with_id($scope2_id) }, "__tests__/template.marko", "8:6"), $cg__input_items && "__tests__/template.marko/subscribe/input_items#5");
					return 0;
				}
			}, $scope2_id, "#text/0", 1, $wg__input_show, 1, 0, 0, ["__tests__/template.marko/shell#11"], $scope0_reason, 0);
			_if(() => {
				if (input.boom) {
					const $scope7_id = _scope_id();
					_html(_text_mark($scope7_id, "#text/0", fail(), 0, 0, 0));
					_scope($scope7_id, {}, "__tests__/template.marko", "17:6");
					return 0;
				}
			}, $scope2_id, "#text/1", 1, $wg__input_boom, 1, 0, 0, ["__tests__/template.marko/shell#14"], $scope0_reason, 2);
			_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope2_id, "__tests__/template.marko/subscribe/input_show#3", $cg__input_show);
			_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope2_id, "__tests__/template.marko/subscribe/input_boom#4", $cg__input_boom);
			_subscribe(_unfilled_if($scope0_reason, 2) && $input_boom__closures, _subscribe(_unfilled_if($scope0_reason, 0) && $input_show__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/template.marko", "7:4"), $cg__input_show && "__tests__/template.marko/subscribe/input_show#3", $wg__input_show || $wg__input_boom), $cg__input_boom && "__tests__/template.marko/subscribe/input_boom#4", $wg__input_show || $wg__input_boom);
			$wg__input_show || $wg__input_boom || _resume_branch($scope2_id);
		}, void 0, () => {
			_scope_reason();
			const $scope6_id = _scope_id();
			_html("<strong>caught</strong>");
		}, 0, "__tests__/template.marko/content#7", "__tests__/template.marko/shell#10");
		_scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "6:2");
	}, () => {
		_scope_reason();
		const $scope5_id = _scope_id();
		_html("<em>loading</em>");
	}, void 0, "__tests__/template.marko/content#6");
	_await($scope0_id, "#text/1", input.late, (late) => {
		const $scope8_id = _scope_id();
		_html(`<em>${_text_mark($scope8_id, "#text/0", late, _write_guard($scope0_reason, 3), $scope0_reason, 3)}</em>`);
		_scope($scope8_id, {}, "__tests__/template.marko", "22:2");
	}, 1, 0, 1, $scope0_reason, 3);
	_html(`<button class=call>${_text_mark($scope0_id, "#text/3", shown, 1, 0, 0)}</button>${_el_mark($scope0_id, "#button/2")}`);
	_script($scope0_id, "__tests__/template.marko/effect#2");
	_patch_let($scope0_id, "__tests__/template.marko/fill/held#8", held);
	_scope($scope0_id, {
		input_items: $wi__input_show && ($ui__input_show || $ui__input_items) && input.items,
		held,
		"ClosureScopes:input_items/13": _write_if($scope0_reason, 1) && ($ui__input_items || $ui__input_show) && $input_items__closures,
		"ClosureScopes:input_show/12": $wi__input_show && $ui__input_show && $input_show__closures,
		"ClosureScopes:input_boom/14": _write_if($scope0_reason, 2) && _unfilled_if($scope0_reason, 2) && $input_boom__closures
	}, "__tests__/template.marko", 0, {
		input_items: ["input.items"],
		held: "4:33"
	}) || _filled_guard($scope0_reason, 1) && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_items", input.items, !$sg__input_items) && $cg__input_show && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_items#12", "input_items");
}, 1);
