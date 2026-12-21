// counter.marko
const $template$1 = "<button> </button>";
const $walks$1 = " D l";
const $setup$1 = [[], ["__tests__/counter.marko/effect#1"]];
_shells({ "__tests__/counter.marko": "^__tests__/counter.marko !__tests__/counter.marko/effect#1; D ;<button> </button>" });
_stateful_return("__tests__/counter.marko");
var counter_default = _template("__tests__/counter.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let n = input;
	_html(`<button>${_text_mark($scope0_id, "#text/1", n)}</button>${_el_mark($scope0_id, "#button/0")}`);
	const $return = n;
	_script($scope0_id, "__tests__/counter.marko/effect#1");
	const $valueChange2 = _patch_bind($scope0_id, "PatchWrite:#TagVariableChange", _resume_scoped(function(v) {
		n = v;
	}, "__tests__/counter.marko/fn/$valueChange#0", $scope0_id) || void 0, 0, 0);
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "__tests__/counter.marko/fill/n#2", n);
	_scope($scope0_id, {
		n,
		"#TagVariableChange": $valueChange2
	}, "__tests__/counter.marko", 0, { n: "1:6" });
	return $return;
});

// template.marko
const $template = "<main><!><p> </p></main>";
const $walks = "D1bD m";
const $setup = [[]];
_shells({ "__tests__/template.marko": "__tests__/template.marko;D1bD ;<main><!><p> </p></main>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_on__OR__input_start = _unfilled_if($scope0_reason, 0), $fg__input_on = _filled_guard($scope0_reason, 1), $fg__input_start = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	_html("<main>");
	const $inputoncounternull_scope = _peek_scope_id();
	let n = _dynamic_tag($scope0_id, "#text/0", _client_renders($scope0_reason, 0) ? 0 : input.on ? counter_default : null, [input.start], 1, 0, 1, 1, $scope0_reason, 0, 0, void 0, 0, "__tests__/template.marko/var/n#0");
	_var($scope0_id, "#scopeOffset/1", $inputoncounternull_scope, "__tests__/template.marko/var/n#0");
	_html(`<p>${_text_mark($scope0_id, "#text/2", n)}</p></main>`);
	(!_client_guard($scope0_reason, 1) || !_client_guard($scope0_reason, 2)) && _patch_render($scope0_id, "__tests__/template.marko/setup/input_on+input_start#1", (($fg__input_on ? " input_on" : "") + ($fg__input_start ? " input_start" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		input_on: _write_if($scope0_reason, 2) && $ui__input_on__OR__input_start && input.on,
		input_start: _write_if($scope0_reason, 1) && $ui__input_on__OR__input_start && input.start
	}, "__tests__/template.marko", 0, {
		input_on: ["input.on"],
		input_start: ["input.start"]
	}) || ($fg__input_on && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:input_on", input.on, !_server_guard($scope0_reason, 1)), $fg__input_start && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_start", input.start, !_server_guard($scope0_reason, 2)));
}, 1);
