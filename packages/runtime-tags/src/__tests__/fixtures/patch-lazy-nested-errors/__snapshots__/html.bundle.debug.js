// data.ts
async function reviews(n) {
	if (!n) throw new Error("reviews down");
	return `Reviews of ${n}`;
}
async function item(n) {
	if (!n) throw new Error("items down");
	return `Details of ${n}`;
}

// item.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = [[[
	"PatchTryBody:#text/0",
	"__tests__/item.marko/shell#7",
	"__tests__/item.marko/content#0"
]]];
_shells({
	"__tests__/item.marko/shell#10": "__tests__/item.marko/shell#10;D ;<p> </p>",
	"__tests__/item.marko/shell#9": "__tests__/item.marko/shell#9;D ;<p> </p>",
	"__tests__/item.marko/shell#8": [[[["PatchAwaitBody:#text/0", "__tests__/item.marko/shell#9"]]], ";b%;<!><!><!>"],
	"__tests__/item.marko/content#3": "__tests__/item.marko/content#3",
	"__tests__/item.marko/shell#7": [[[[
		"PatchTryBody:#text/0",
		"__tests__/item.marko/shell#8",
		"__tests__/item.marko/content#3"
	], ["PatchAwaitBody:#text/1", "__tests__/item.marko/shell#10"]]], ";b%b%;<!><!><!><!>"],
	"__tests__/item.marko/content#0": "__tests__/item.marko/content#0",
	"__tests__/item.marko": [$setup$1, ";b%;<!><!><!>"]
});
var item_default = _template("__tests__/item.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_n = _client_guard($scope0_reason, 0), $wg__input_n = _write_guard($scope0_reason, 0), $wi__input_n = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_n__closures = new Set();
	_try($scope0_id, "#text/0", () => {
		const $scope2_reason = _scope_reason();
		const $scope2_id = _scope_id();
		_try($scope2_id, "#text/0", () => {
			const $scope4_reason = _scope_reason();
			const $scope4_id = _scope_id();
			_await($scope4_id, "#text/0", reviews(input.n), (r) => {
				const $scope5_id = _scope_id();
				_html(`<p>${_text_mark($scope5_id, "#text/0", r, $wg__input_n, $scope0_reason, 0)}</p>`);
				_scope($scope5_id, {}, "__tests__/item.marko", "4:6");
			}, 1, 0, 1, $scope0_reason, 0);
			_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope4_id, "__tests__/item.marko/subscribe/input_n#5", 1);
			$wi__input_n && _subscribe(_unfilled_if($scope0_reason, 0) && $input_n__closures, _scope($scope4_id, {
				_: _scope_with_id($scope2_id),
				"ClosureSignalIndex:input_n/4": 3
			}, "__tests__/item.marko", "3:4"), $cg__input_n && "__tests__/item.marko/subscribe/input_n#5", 0);
			$wi__input_n && _resume_branch($scope4_id);
		}, void 0, () => {
			const $scope3_reason = _scope_reason();
			const $scope3_id = _scope_id();
			_html(`No reviews for item ${_text_mark($scope3_id, "#text/0", input.n, $wg__input_n * 2, $scope0_reason, 0)}`);
			_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope3_id, "__tests__/item.marko/subscribe/input_n#4", $cg__input_n);
			_subscribe(_unfilled_if($scope0_reason, 0) && $input_n__closures, _scope($scope3_id, {
				_: _scope_with_id($scope2_id),
				"ClosureSignalIndex:input_n/4": $wi__input_n && 2
			}, "__tests__/item.marko", "5:6"), $cg__input_n && "__tests__/item.marko/subscribe/input_n#4", $wg__input_n);
			$wg__input_n || _resume_branch($scope3_id);
		}, 0, "__tests__/item.marko/content#3", "__tests__/item.marko/shell#8");
		_await($scope2_id, "#text/1", item(input.n), (i) => {
			const $scope6_id = _scope_id();
			_html(`<p>${_text_mark($scope6_id, "#text/0", i, $wg__input_n, $scope0_reason, 0)}</p>`);
			_scope($scope6_id, {}, "__tests__/item.marko", "7:4");
		}, 1, 0, 1, $scope0_reason, 0);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope2_id, "__tests__/item.marko/subscribe/input_n#2", 1);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_n__closures, _scope($scope2_id, {
			_: _scope_with_id($scope0_id),
			"ClosureSignalIndex:input_n/4": $wi__input_n && 1
		}, "__tests__/item.marko", "2:2"), $cg__input_n && "__tests__/item.marko/subscribe/input_n#2", 0);
		_resume_branch($scope2_id);
	}, void 0, () => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		_html(`Item ${_text_mark($scope1_id, "#text/0", input.n, $wg__input_n * 2, $scope0_reason, 0)} is unavailable`);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "__tests__/item.marko/subscribe/input_n#1", $cg__input_n);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_n__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/item.marko", "8:4"), $cg__input_n && "__tests__/item.marko/subscribe/input_n#1", $wg__input_n);
		$wg__input_n || _resume_branch($scope1_id);
	}, 0, "__tests__/item.marko/content#0", "__tests__/item.marko/shell#7");
	_scope($scope0_id, {
		input_n: input.n,
		"ClosureScopes:input_n/4": $wi__input_n && $input_n__closures
	}, "__tests__/item.marko", 0, { input_n: ["input.n"] }) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "PatchMarkedWrite:input_n", input.n, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope0_id, "__tests__/item.marko/subscribers/input_n#6", "input_n");
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<button> </button><!>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` D l%b/${_w0}&b`)("b%c");
const $Item_withLoadAssets = withLoadAssets(() => item_default, "__tests__/item.marko", flush, "ready:__tests__/item.marko");
const $setup = [
	[],
	["__tests__/template.marko/effect#0"],
	["#childScope/3>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => ` D l%b/${_w0}&b`)("b%c")};${((_w0) => `<button> </button><!>${_w0}<!>`)($template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let n = 0;
	_html(`<button>${_text_mark($scope0_id, "#text/1", n)}</button>${_el_mark($scope0_id, "#button/0")}`);
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/3", 0);
	$Item_withLoadAssets({ n: input.n });
	_patch_child_end();
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/n#1", n);
	_scope($scope0_id, {
		n,
		"#childScope/3": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { n: "2:6" });
}, 1);
