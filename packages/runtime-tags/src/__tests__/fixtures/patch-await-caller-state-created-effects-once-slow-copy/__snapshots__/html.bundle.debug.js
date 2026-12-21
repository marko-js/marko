// tags/show-await.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
function count(el) {
	return (parseInt(el.textContent) || 0) + 1;
}
const $setup$1 = [[["PatchAwaitBody:#text/0", "__tests__/tags/show-await.marko/shell#4"]]];
_shells({
	"__tests__/tags/show-await.marko/shell#4": "__tests__/tags/show-await.marko/shell#4 !__tests__/tags/show-await.marko/effect#2; D%c%l b b ;<p><!>:<!></p><output></output><output></output><output></output>",
	"__tests__/tags/show-await.marko": [$setup$1, ";b%;<!><!><!>"]
});
var show_await_default = _template("__tests__/tags/show-await.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_label__closures = new Set();
	_await($scope0_id, "#text/0", input.promise, (x) => {
		const $scope1_id = _scope_id(), $fg__input_promise = _filled_guard($scope0_reason, 0);
		$fg__input_promise && _patch_write($scope1_id, "PatchMarkedWrite:x", x, !_server_guard($scope0_reason, 0));
		_html(`<p>${_text_mark($scope1_id, "#text/1", input.label, _write_guard($scope0_reason, 1), $scope0_reason, 1)}:${_text_mark($scope1_id, "#text/2", x, _write_guard($scope0_reason, 0) * 2, $scope0_reason, 0)}</p>${_el_mark($scope1_id, "#p/0")}<output></output>${_el_mark($scope1_id, "#output/3")}<output></output>${_el_mark($scope1_id, "#output/4")}<output></output>${_el_mark($scope1_id, "#output/5")}`);
		_script($scope1_id, "__tests__/tags/show-await.marko/effect/x#0", 1, $fg__input_promise);
		_script($scope1_id, "__tests__/tags/show-await.marko/effect/input_label#1", 1, _filled_guard($scope0_reason, 1));
		_script($scope1_id, "__tests__/tags/show-await.marko/effect#2");
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "__tests__/tags/show-await.marko/subscribe/input_label#3", $cg__input_label);
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_label__closures, _scope($scope1_id, { x }, "__tests__/tags/show-await.marko", "4:2", { x: "4:8" }), $cg__input_label && "__tests__/tags/show-await.marko/subscribe/input_label#3");
	}, 1, 0, 1, $scope0_reason, 0);
	_scope($scope0_id, {
		input_label: input.label,
		"ClosureScopes:input_label/5": _write_if($scope0_reason, 1) && $input_label__closures
	}, "__tests__/tags/show-await.marko", 0, { input_label: ["input.label"] }) || _filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 1));
});

// template.marko
const $template = "<button class=swap>swap</button><!><!>";
const $walks = " b%c";
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0; b%;<button class=swap>swap</button><!><!>",
	"__tests__/template.marko/shell#2": [[
		["__tests__/template.marko/setup/p#3"],
		[],
		["#childScope/0>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c")};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1)}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let p = input.promise;
	_html(`<button class=swap>swap</button>${_el_mark($scope0_id, "#button/0")}`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(2);
			const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
			show_await_default({
				promise: p,
				label: "static"
			});
			_patch_child_end();
			_scope($scope1_id, {
				_: _scope_with_id($scope0_id),
				"#childScope/0": _existing_scope($childScope)
			}, "__tests__/template.marko", "3:2");
			return 0;
		}
	}, $scope0_id, "#text/1", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["__tests__/template.marko/shell#2"], $scope0_reason, 1);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "__tests__/template.marko/fill/p#1", p);
	_scope($scope0_id, { p: _write_if($scope0_reason, 1) && p }, "__tests__/template.marko", 0, { p: "1:6" });
}, 1);
