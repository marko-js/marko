// tags/child-press.marko
const $template$2 = "<button class=press>press</button>";
const $walks$2 = " b";
const $setup$2 = [[]];
_shells({ "__tests__/tags/child-press.marko": "__tests__/tags/child-press.marko; ;<button class=press>press</button>" });
var child_press_default = _template("__tests__/tags/child-press.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_onPress = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_html(`<button class=press>press</button>${_el_mark($scope0_id, "#button/0")}`);
	_script($scope0_id, "__tests__/tags/child-press.marko_0_input_onPress#3", 1, $fg__input_onPress);
	_scope($scope0_id, { input_onPress: input.onPress }, "__tests__/tags/child-press.marko", 0, { input_onPress: ["input.onPress"] }) || $fg__input_onPress && _patch_write($scope0_id, "PatchMarkedWrite:input_onPress", input.onPress, !_server_guard($scope0_reason, 0));
});

// tags/show-await.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = [[["PatchAwaitBody:#text/0", "__tests__/tags/show-await.marko_1*content"]]];
_shells({
	"__tests__/tags/show-await.marko_1*content": [[
		[],
		[],
		["#childScope/0>", $setup$2]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&D l`)(" b")};${/*@__PURE__*/ ((_w0) => `${_w0}<p> </p>`)($template$2)}`],
	"__tests__/tags/show-await.marko": [$setup$1, ";b%;<!><!><!>"]
});
var show_await_default = _template("__tests__/tags/show-await.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	_await($scope0_id, "#text/0", input.promise, (x) => {
		const $scope1_id = _scope_id();
		_set_scope_reason(($scope0_page ? _updates_from($scope0_reason, 1) : 0) << 1);
		const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
		child_press_default({ onPress: _resume_scoped(function(event) {
			event.target.textContent = "pressed:" + input.label;
		}, "__tests__/tags/show-await.marko_1/onPress", $scope1_id) });
		_patch_child_end();
		_html(`<p>${_text_mark($scope1_id, "#text/1", x, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</p>`);
		_scope($scope1_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/tags/show-await.marko", "1:2");
	}, 1, 0, 1, 0, $scope0_reason, 0);
	_scope($scope0_id, { input_label: input.label }, "__tests__/tags/show-await.marko", 0, { input_label: ["input.label"] }) || _filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 1));
});

// template.marko
const $template = "<button class=swap>swap</button><!><!>";
const $walks = " b%c";
const $setup = [[], ["__tests__/template.marko_0"]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko_0; b%;<button class=swap>swap</button><!><!>",
	"__tests__/template.marko_1*shell": [[
		["__tests__/template.marko_1_p#0:6/setup"],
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
	}, $scope0_id, "#text/1", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["__tests__/template.marko_1*shell"], $scope0_reason, 1);
	_script($scope0_id, "__tests__/template.marko_0");
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "__tests__/template.marko_0_p#6/fill", p);
	_scope($scope0_id, { p: _write_if($scope0_reason, 1) && p }, "__tests__/template.marko", 0, { p: "1:6" });
}, 1);
