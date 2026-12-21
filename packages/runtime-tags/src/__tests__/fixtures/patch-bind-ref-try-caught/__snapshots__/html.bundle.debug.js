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
const $template = "<!><!><button class=fail>fail</button><button class=call> </button>";
const $walks = "b%b b D l";
function fail() {
	throw new Error("caught");
}
const $setup = [[[
	"PatchTryBody:#text/0",
	"__tests__/template.marko/shell#8",
	"__tests__/template.marko/content#5"
]], ["__tests__/template.marko/effect#2"]];
_shells({
	"__tests__/template.marko/content#5": "__tests__/template.marko/content#5",
	"__tests__/template.marko/shell#8": "__tests__/template.marko/shell#8 __tests__/template.marko/subscribe/failed#4;b%b%;<!><!><!><!>",
	"__tests__/template.marko": [$setup, ";b%b b D ;<!><!><button class=fail>fail</button><button class=call> </button>"],
	"__tests__/template.marko/shell#9": [[
		[],
		[],
		["#childScope/0>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$1)};${$template$1}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_items = _updates_from($scope0_reason, 0), $cg__input_items = _client_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_items__closures = new Set();
	const $failed__closures = new Set();
	let held = null;
	let shown = "none";
	let failed = false;
	_try($scope0_id, "#text/0", () => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		_for_of(input.items, (item) => {
			const $scope2_id = _scope_id();
			_filled_guard($scope0_reason, 0) && _patch_write($scope2_id, "PatchMarkedWrite:item_label", item?.label, !_server_guard($scope0_reason, 0));
			_set_scope_reason($uf__input_items << 1 | $uf__input_items << 3);
			const $childScope = _peek_scope_id($scope2_id, "#childScope/0", 0);
			child_default({
				actions: { read: _bind_resume(() => item.label, "__tests__/template.marko/fn/$actions#0", $scope2_id) },
				label: item.label,
				hold: _bind_resume(function(actions) {
					held = actions;
				}, "__tests__/template.marko/fn/$hold#1", $scope2_id)
			});
			_patch_child_end();
			_scope($scope2_id, {
				item_label: item?.label,
				_: _scope_with_id($scope1_id),
				"#childScope/0": _existing_scope($childScope)
			}, "__tests__/template.marko", "8:4", { item_label: ["item.label", "8:8"] });
		}, "id", $scope1_id, "#text/0", 1, 1, 1, 0, 0, "__tests__/template.marko/shell#9", $scope0_reason, 0);
		_if(() => {
			if (failed) {
				const $scope4_id = _scope_id();
				_html(_escape(fail()));
				_scope($scope4_id, {}, "__tests__/template.marko", "15:4");
				return 0;
			}
		}, $scope1_id, "#text/1");
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "__tests__/template.marko/subscribe/input_items#3", $cg__input_items);
		_subscribe($failed__closures, _subscribe(_unfilled_if($scope0_reason, 0) && $input_items__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "7:2"), $cg__input_items && "__tests__/template.marko/subscribe/input_items#3"), "__tests__/template.marko/subscribe/failed#4");
	}, void 0, () => {
		_scope_reason();
		const $scope3_id = _scope_id();
		_html("<strong>caught</strong>");
	}, 0, "__tests__/template.marko/content#5", "__tests__/template.marko/shell#8");
	_html(`<button class=fail>fail</button>${_el_mark($scope0_id, "#button/1")}<button class=call>${_text_mark($scope0_id, "#text/3", shown, 1, 0, 0)}</button>${_el_mark($scope0_id, "#button/2")}`);
	_script($scope0_id, "__tests__/template.marko/effect#2");
	_patch_let($scope0_id, "__tests__/template.marko/fill/held#6", held);
	_patch_let($scope0_id, "__tests__/template.marko/fill/failed#7", failed);
	_scope($scope0_id, {
		held,
		"ClosureScopes:input_items/10": _write_if($scope0_reason, 0) && _unfilled_if($scope0_reason, 0) && $input_items__closures,
		"ClosureScopes:failed/11": $failed__closures
	}, "__tests__/template.marko", 0, { held: "4:33" });
}, 1);
