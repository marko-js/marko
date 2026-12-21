// tags/counter-box/index.marko
const $template$1 = "<span> </span><button class=mode>b</button><button class=go>go</button>";
const $walks$1 = "D l b b";
const $setup$1 = [[], ["__tests__/tags/counter-box/index.marko/effect#1"]];
_shells({ "__tests__/tags/counter-box/index.marko": "^__tests__/tags/counter-box/index.marko !__tests__/tags/counter-box/index.marko/effect#1;D l b ;<span> </span><button class=mode>b</button><button class=go>go</button>" });
_stateful_return("__tests__/tags/counter-box/index.marko");
var counter_box_default = _template("__tests__/tags/counter-box/index.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_onA = _filled_guard($scope0_reason, 0), $fg__input_onB = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let mode = "a";
	_html(`<span>${_text_mark($scope0_id, "#text/0", mode)}</span><button class=mode>b</button>${_el_mark($scope0_id, "#button/1")}<button class=go>go</button>${_el_mark($scope0_id, "#button/2")}`);
	const $return = mode;
	_script($scope0_id, "__tests__/tags/counter-box/index.marko/effect#1");
	_script($scope0_id, "__tests__/tags/counter-box/index.marko/effect/input_onA+input_onB+mode#0", 1, 0, (($fg__input_onA ? " input_onA" : "") + ($fg__input_onB ? " input_onB" : "")).slice(1), (!_client_guard($scope0_reason, 0) || !_client_guard($scope0_reason, 1)) && "__tests__/tags/counter-box/index.marko/setup/input_onA+input_onB+mode#3");
	const $valueChange = _patch_bind($scope0_id, "PatchWrite:#TagVariableChange", (mode === "a" ? input.onA : input.onB) || void 0, 0, 0);
	_patch_let($scope0_id, "__tests__/tags/counter-box/index.marko/fill/mode#2", mode);
	_scope($scope0_id, {
		input_onA: input.onA,
		input_onB: input.onB,
		mode,
		"#TagVariableChange": $valueChange
	}, "__tests__/tags/counter-box/index.marko", 0, {
		input_onA: ["input.onA"],
		input_onB: ["input.onB"],
		mode: "1:6"
	}) || ($fg__input_onA && _patch_write($scope0_id, "PatchMarkedWrite:input_onA", input.onA, !_server_guard($scope0_reason, 0)), $fg__input_onB && _patch_write($scope0_id, "PatchMarkedWrite:input_onB", input.onB, !_server_guard($scope0_reason, 1)));
	return $return;
});

// template.marko
const $template = "<!><!><p> </p>";
const $walks = "b%bD l";
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko;b%bD ;<!><!><p> </p>",
	"__tests__/template.marko/shell#4": [[
		[],
		["__tests__/template.marko/effect#3"],
		["#childScope/0>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `0${_w0}& b`)($walks$1)};${/*@__PURE__*/ ((_w0) => `${_w0}<button class=set>set</button>`)($template$1)}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_p = _updates_from($scope0_reason, 1), $fg__input_p = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	$fg__input_p && _patch_write($scope0_id, "PatchMarkedWrite:input_p", input.p, !_server_guard($scope0_reason, 1));
	let last = "none";
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason($uf__input_p << 1 | $uf__input_p << 3);
			const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0, 1);
			let count = counter_box_default({
				onA: _bind_resume(function(v) {
					last = input.p + "a" + v;
				}, "__tests__/template.marko/fn/$onA#0", $scope1_id),
				onB: _bind_resume(function(v) {
					last = input.p + "b" + v;
				}, "__tests__/template.marko/fn/$onB#1", $scope1_id)
			});
			_var($scope1_id, "#scopeOffset/1", $childScope, "__tests__/template.marko/var/count#2");
			_patch_child_end();
			_html(`<button class=set>set</button>${_el_mark($scope1_id, "#button/2")}`);
			_script($scope1_id, "__tests__/template.marko/effect#3");
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "__tests__/template.marko/setup/input_p#5");
			_scope($scope1_id, {
				_: _scope_with_id($scope0_id),
				"#childScope/0": _existing_scope($childScope)
			}, "__tests__/template.marko", "2:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/template.marko/shell#4"], $scope0_reason, 0);
	_html(`<p>${_text_mark($scope0_id, "#text/1", last, 1, 0, 0)}</p>`);
	$fg__input_p && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "__tests__/template.marko/setup/input_p#5", "input_p");
	_scope($scope0_id, { input_p: input.p }, "__tests__/template.marko", 0, { input_p: ["input.p"] });
}, 1);
