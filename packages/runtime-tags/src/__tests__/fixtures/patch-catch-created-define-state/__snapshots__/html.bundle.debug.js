// lazy-child.marko
const $template$2 = "<button><!>:<!></button>";
const $walks$2 = " D%c%l";
const $setup$2 = [[], ["__tests__/lazy-child.marko/effect#0"]];
_shells({ "__tests__/lazy-child.marko": "__tests__/lazy-child.marko !__tests__/lazy-child.marko/effect#0; D%c%;<button><!>:<!></button>" });
var lazy_child_default = _template("__tests__/lazy-child.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let count = 0;
	_html(`<button>${_text_mark($scope0_id, "#text/1", input.label, _write_guard($scope0_reason, 0), $scope0_reason, 0)}:${_text_mark($scope0_id, "#text/2", count, 2)}</button>${_el_mark($scope0_id, "#button/0")}`);
	_script($scope0_id, "__tests__/lazy-child.marko/effect#0");
	_patch_let($scope0_id, "__tests__/lazy-child.marko/fill/count#1", count);
	_scope($scope0_id, { count }, "__tests__/lazy-child.marko", 0, { count: "1:6" });
});

// child.marko
const $template$1 = "<button><!>:<!></button>";
const $walks$1 = " D%c%l";
const $setup$1 = [[], ["__tests__/child.marko/effect#0"]];
_shells({ "__tests__/child.marko": "__tests__/child.marko !__tests__/child.marko/effect#0; D%c%;<button><!>:<!></button>" });
var child_default = _template("__tests__/child.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let count = 0;
	_html(`<button>${_text_mark($scope0_id, "#text/1", input.label, _write_guard($scope0_reason, 0), $scope0_reason, 0)}:${_text_mark($scope0_id, "#text/2", count, 2)}</button>${_el_mark($scope0_id, "#button/0")}`);
	_script($scope0_id, "__tests__/child.marko/effect#0");
	_patch_let($scope0_id, "__tests__/child.marko/fill/count#1", count);
	_scope($scope0_id, { count }, "__tests__/child.marko", 0, { count: "1:6" });
});

// template.marko
const $LazyBody_content__walks = /*@__PURE__*/ ((_w0) => `b%b/${_w0}&b`)($walks$2);
const $LazyBody_content__template = /*@__PURE__*/ ((_w0) => `<!><!>${_w0}<!>`)($template$2);
const $ChildBody_content__walks = /*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$1);
const $ChildBody_content__template = $template$1;
const $OwnBody_content__walks = " Db%l";
const $OwnBody_content__template = "<button>own:<!></button>";
const $Inner_content__walks = /*@__PURE__*/ ((_w0) => `b%b/${_w0}&b`)($walks$2);
const $Inner_content__template = /*@__PURE__*/ ((_w0) => `<!><!>${_w0}<!>`)($template$2);
const $Outer_content__walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($Inner_content__walks);
const $Outer_content__template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($Inner_content__template);
const $template = "<!><!><!>";
const $walks = "b%c";
function boom(error) {
	throw error;
}
const $LazyChild_withLoadAssets = withLoadAssets(() => lazy_child_default, "__tests__/lazy-child.marko", flush, "ready:__tests__/lazy-child.marko");
const $setup = [[[
	"PatchTryBody:#text/0",
	"__tests__/template.marko/shell#12",
	"__tests__/template.marko/content#7"
]]];
_shells({
	"__tests__/template.marko/content#7": [[
		[],
		[],
		[">#childScope/1>", [[""]]],
		[">#childScope/1>#childScope/1>", $setup$2],
		[">#childScope/2>", [[""]]],
		[">#childScope/2>#childScope/0>", $setup$1],
		["#childScope/3>", [[], ["__tests__/template.marko/effect#9"]]],
		[">#childScope/4>", [[""]]],
		[">#childScope/4>>#childScope/0>", [[""]]],
		[">#childScope/4>>#childScope/0>#childScope/1>", $setup$2]
	], `;${/*@__PURE__*/ ((_w0, _w1, _w2, _w3) => `D l/${_w0}&/${_w1}&/${_w2}&/${_w3}&b`)($LazyBody_content__walks, $ChildBody_content__walks, $OwnBody_content__walks, $Outer_content__walks)};${/*@__PURE__*/ ((_w0, _w1, _w2, _w3) => `<b> </b>${_w0}${_w1}${_w2}${_w3}<!>`)($LazyBody_content__template, $ChildBody_content__template, $OwnBody_content__template, $Outer_content__template)}`],
	"__tests__/template.marko/shell#12": "__tests__/template.marko/shell#12;D ;<p> </p>",
	"__tests__/template.marko": [$setup, ";b%;<!><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 0), $uf__input_label = _updates_from($scope0_reason, 0), $wi__input_label = _write_if($scope0_reason, 0), $cg__input_error = _client_guard($scope0_reason, 1), $wg__input_error = _write_guard($scope0_reason, 1), $wi__input_error = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_label__closures = new Set();
	const $input_error__closures = new Set();
	const LazyBody = { content: _content("__tests__/template.marko/content#0", () => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		_set_scope_reason($uf__input_label << 1);
		const $childScope = _peek_scope_id($scope1_id, "#childScope/1", 0);
		$LazyChild_withLoadAssets({ label: input.label });
		_patch_child_end();
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "__tests__/template.marko/subscribe/input_label#1", $cg__input_label);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_label__closures, _scope($scope1_id, {
			_: _scope_with_id($scope0_id),
			"#childScope/1": _existing_scope($childScope)
		}, "__tests__/template.marko", "6:2"), $cg__input_label && "__tests__/template.marko/subscribe/input_label#1", 0);
		_resume_branch($scope1_id);
	}, $scope0_id) };
	const ChildBody = { content: _content("__tests__/template.marko/content#2", () => {
		const $scope2_id = _scope_id();
		const $scope2_reason = _scope_reason();
		_set_scope_reason($uf__input_label << 1);
		const $childScope2 = _peek_scope_id($scope2_id, "#childScope/0", 1);
		child_default({ label: input.label });
		_patch_child_end();
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope2_id, "__tests__/template.marko/subscribe/input_label#3", $cg__input_label);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_label__closures, _scope($scope2_id, {
			_: _scope_with_id($scope0_id),
			"#childScope/0": _existing_scope($childScope2),
			"ClosureSignalIndex:input_label/5": $wi__input_label && 1
		}, "__tests__/template.marko", "9:2"), $cg__input_label && "__tests__/template.marko/subscribe/input_label#3", 0);
		_resume_branch($scope2_id);
	}, $scope0_id) };
	const OwnBody = { content: _content("__tests__/template.marko/content#8", () => {
		const $scope6_id = _scope_id();
		_scope_reason();
		let count = 0;
		_html(`<button>own:${_text_mark($scope6_id, "#text/1", count, 2)}</button>${_el_mark($scope6_id, "#button/0")}`);
		_script($scope6_id, "__tests__/template.marko/effect#9");
		_patch_let($scope6_id, "__tests__/template.marko/fill/count#13", count);
		_scope($scope6_id, { count }, "__tests__/template.marko", "12:2", { count: "13:8" });
	}, $scope0_id) };
	const Inner = { content: _content("__tests__/template.marko/content#4", () => {
		const $scope3_id = _scope_id();
		const $scope3_reason = _scope_reason();
		_set_scope_reason($uf__input_label << 1);
		const $childScope3 = _peek_scope_id($scope3_id, "#childScope/1", 2);
		$LazyChild_withLoadAssets({ label: input.label });
		_patch_child_end();
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope3_id, "__tests__/template.marko/subscribe/input_label#5", $cg__input_label);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_label__closures, _scope($scope3_id, {
			_: _scope_with_id($scope0_id),
			"#childScope/1": _existing_scope($childScope3),
			"ClosureSignalIndex:input_label/5": $wi__input_label && 2
		}, "__tests__/template.marko", "16:2"), $cg__input_label && "__tests__/template.marko/subscribe/input_label#5", 0);
		_resume_branch($scope3_id);
	}, $scope0_id) };
	const Outer = { content: _content("__tests__/template.marko/content#10", () => {
		const $scope7_id = _scope_id();
		_scope_reason();
		const $childScope4 = _peek_scope_id($scope7_id, "#childScope/0", 3, 0, $scope0_id);
		Inner.content({});
		_patch_child_end($childScope4, $scope0_id);
		_scope($scope7_id, {
			_: _scope_with_id($scope0_id),
			"#childScope/0": _existing_scope($childScope4)
		}, "__tests__/template.marko", "19:2");
	}, $scope0_id) };
	_try($scope0_id, "#text/0", () => {
		const $scope4_reason = _scope_reason();
		const $scope4_id = _scope_id();
		_html(`<p>${_text_mark($scope4_id, "#text/0", input.error ? boom(input.error) : "ok", $wg__input_error, $scope0_reason, 1)}</p>`);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope4_id, "__tests__/template.marko/subscribe/input_error#6", $cg__input_error);
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_error__closures, _scope($scope4_id, { _: $wi__input_error && _scope_with_id($scope0_id) }, "__tests__/template.marko", "22:2"), $cg__input_error && "__tests__/template.marko/subscribe/input_error#6", $wg__input_error);
		$wg__input_error || _resume_branch($scope4_id);
	}, void 0, (err) => {
		const $scope5_reason = _scope_reason();
		const $scope5_id = _scope_id();
		_html(`<b>${_text_mark($scope5_id, "#text/0", err.message, 1, 4, 0)}</b>`);
		const $childScope5 = _peek_scope_id($scope5_id, "#childScope/1", 4, 0, $scope0_id);
		LazyBody.content({});
		_patch_child_end($childScope5, $scope0_id);
		const $childScope6 = _peek_scope_id($scope5_id, "#childScope/2", 5, 0, $scope0_id);
		ChildBody.content({});
		_patch_child_end($childScope6, $scope0_id);
		const $childScope7 = _peek_scope_id($scope5_id, "#childScope/3", 6);
		OwnBody.content({});
		_patch_child_end();
		const $childScope8 = _peek_scope_id($scope5_id, "#childScope/4", 7, 0, $scope0_id);
		Outer.content({});
		_patch_child_end($childScope8, $scope0_id);
		_scope($scope5_id, {
			_: _scope_with_id($scope0_id),
			"#childScope/1": _existing_scope($childScope5),
			"#childScope/2": _existing_scope($childScope6),
			"#childScope/3": _existing_scope($childScope7),
			"#childScope/4": _existing_scope($childScope8)
		}, "__tests__/template.marko", "24:4");
	}, 0, "__tests__/template.marko/content#7", "__tests__/template.marko/shell#12");
	_scope($scope0_id, {
		input_label: input.label,
		"ClosureScopes:input_label/5": $wi__input_label && $input_label__closures,
		"ClosureScopes:input_error/6": $wi__input_error && _unfilled_if($scope0_reason, 1) && $input_error__closures
	}, "__tests__/template.marko", 0, { input_label: ["input.label"] }) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_label#11", "input_label");
}, 1);
