// tags/counter.marko
const $template$2 = "<button class=inc><!> <!></button>";
const $walks$2 = " D%c%l";
const $setup$2 = [[], ["__tests__/tags/counter.marko/effect#0"]];
_shells({ "__tests__/tags/counter.marko": "^__tests__/tags/counter.marko !__tests__/tags/counter.marko/effect#0; D%c%;<button class=inc><!> <!></button>" });
_stateful_return("__tests__/tags/counter.marko");
var counter_default = _template("__tests__/tags/counter.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let n = 0;
	_html(`<button class=inc>${_text_mark($scope0_id, "#text/1", input.label, _write_guard($scope0_reason, 0), $scope0_reason, 0)} ${_text_mark($scope0_id, "#text/2", n, 2)}</button>${_el_mark($scope0_id, "#button/0")}`);
	const $return = n;
	_script($scope0_id, "__tests__/tags/counter.marko/effect#0");
	_patch_let($scope0_id, "__tests__/tags/counter.marko/fill/n#1", n);
	_scope($scope0_id, { n }, "__tests__/tags/counter.marko", 0, { n: "1:6" });
	return $return;
});

// tags/other.marko
const $template$1 = "<i> </i>";
const $walks$1 = "D l";
const $setup$1 = [[]];
_shells({ "__tests__/tags/other.marko": "^__tests__/tags/other.marko;D ;<i> </i>" });
var other_default = _template("__tests__/tags/other.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<i>${_text_mark($scope0_id, "#text/0", input.label, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</i>`);
	const $return = -1;
	_scope($scope0_id, {}, "__tests__/tags/other.marko", 0);
	return $return;
});

// template.marko
const $template = "<!><!><p> </p>";
const $walks = "b1b D l";
const $setup = [[]];
_shells({ "__tests__/template.marko": "__tests__/template.marko;b1b D ;<!><!><p> </p>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_which__OR__input_label = _unfilled_if($scope0_reason, 0), $fg__input_which = _filled_guard($scope0_reason, 1), $fg__input_label = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $inputwhichcounterother_scope = _peek_scope_id();
	let count = _dynamic_tag($scope0_id, "#text/0", _client_renders($scope0_reason, 0) ? 0 : input.which ? counter_default : other_default, { label: input.label }, 1, 0, 0, 1, $scope0_reason, 0, 0, void 0, 0, "__tests__/template.marko/var/count#0");
	_var($scope0_id, "#scopeOffset/1", $inputwhichcounterother_scope, "__tests__/template.marko/var/count#0");
	_html(`<p>${_text_mark($scope0_id, "#text/3", count)}</p>${_el_mark($scope0_id, "#p/2")}`);
	_script($scope0_id, "__tests__/template.marko/effect/count#1");
	(!_client_guard($scope0_reason, 1) || !_client_guard($scope0_reason, 2)) && _patch_render($scope0_id, "__tests__/template.marko/setup/input_which+input_label#2", (($fg__input_which ? " input_which" : "") + ($fg__input_label ? " input_label" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		input_which: _write_if($scope0_reason, 2) && $ui__input_which__OR__input_label && input.which,
		input_label: _write_if($scope0_reason, 1) && $ui__input_which__OR__input_label && input.label,
		count
	}, "__tests__/template.marko", 0, {
		input_which: ["input.which"],
		input_label: ["input.label"],
		count: "3:35"
	}) || ($fg__input_which && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:input_which", input.which, !_server_guard($scope0_reason, 1)), $fg__input_label && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 2)));
}, 1);
