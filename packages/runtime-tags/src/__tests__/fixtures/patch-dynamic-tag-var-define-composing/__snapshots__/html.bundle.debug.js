// tags/label-text.marko
const $template$1 = "<i> </i>";
const $walks$1 = "D l";
const $setup$1 = [[]];
_shells({ "__tests__/tags/label-text.marko": "__tests__/tags/label-text.marko;D ;<i> </i>" });
var label_text_default = _template("__tests__/tags/label-text.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<i>${_text_mark($scope0_id, "#text/0", input.label, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</i>`);
	_scope($scope0_id, {}, "__tests__/tags/label-text.marko", 0);
});

// template.marko
const $template = "<!><!><p> </p>";
const $walks = "b1bD l";
const $setup = [[]];
_shells({
	"__tests__/template.marko_2*content": [
		[
			[],
			[],
			["#childScope/0>", $setup$1]
		],
		"",
		"^"
	],
	"__tests__/template.marko_1*content": "^__tests__/template.marko_1*content !__tests__/template.marko_1",
	"__tests__/template.marko": "__tests__/template.marko;b1bD ;<!><!><p> </p>"
});
_stateful_return("__tests__/template.marko_1*content");
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 1), $wi__input_label__OR__input_which = _write_if($scope0_reason, 0), $ui__input_label__OR__input_which = _unfilled_if($scope0_reason, 0), $wi__input_label = _write_if($scope0_reason, 1), $ui__input_label = _unfilled_if($scope0_reason, 1), $fg__input_label = _filled_guard($scope0_reason, 1), $fg__input_which = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_label__closures = new Set();
	const Counter = { content: _content_resume("__tests__/template.marko_1*content", () => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		let n = 0;
		_html(`<button class=inc>${_text_mark($scope1_id, "#text/1", input.label, _write_guard($scope0_reason, 1), $scope0_reason, 1)} ${_text_mark($scope1_id, "#text/2", n, 2)}</button>${_el_mark($scope1_id, "#button/0")}`);
		const $return = n;
		_script($scope1_id, "__tests__/template.marko_1");
		$cg__input_label && _patch_render($scope1_id, "__tests__/template.marko_1_input_label#0:5/subscribe");
		_patch_let($scope1_id, "__tests__/template.marko_1_n#3/fill", n);
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_label__closures, _scope($scope1_id, {
			n,
			_: $wi__input_label__OR__input_which && _scope_with_id($scope0_id)
		}, "__tests__/template.marko", "1:2", { n: "2:8" }), $cg__input_label && "__tests__/template.marko_1_input_label#0:5/subscribe");
		return $return;
	}, $scope0_id) };
	const Other = { content: _content_resume("__tests__/template.marko_2*content", () => {
		const $scope2_id = _scope_id();
		const $scope2_reason = _scope_reason();
		_set_scope_reason(_updates_from($scope0_reason, 1) << 1);
		const $childScope = _peek_scope_id($scope2_id, "#childScope/0", 0);
		label_text_default({ label: input.label });
		_patch_child_end();
		const $return2 = -1;
		$cg__input_label && _patch_render($scope2_id, "__tests__/template.marko_2_input_label#0:5/subscribe");
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_label__closures, _scope($scope2_id, {
			_: $wi__input_label__OR__input_which && _scope_with_id($scope0_id),
			"#childScope/0": _existing_scope($childScope),
			"ClosureSignalIndex:input_label/11": $wi__input_label && 1
		}, "__tests__/template.marko", "6:2"), $cg__input_label && "__tests__/template.marko_2_input_label#0:5/subscribe", 0);
		_resume_branch($scope2_id);
		return $return2;
	}, $scope0_id) };
	const $inputwhichCounterOther_scope = _peek_scope_id();
	let count = _dynamic_tag($scope0_id, "#text/0", _client_renders($scope0_reason, 0) ? 0 : input.which ? Counter : Other, { label: input.label }, 9, 0, 0, 1, $scope0_reason, 0, 0, void 0, 0, "__tests__/template.marko_0_count#10/var");
	_var($scope0_id, "#scopeOffset/1", $inputwhichCounterOther_scope, "__tests__/template.marko_0_count#10/var");
	_html(`<p>${_text_mark($scope0_id, "#text/2", count)}</p>`);
	$ui__input_label__OR__input_which && _patch_write($scope0_id, "PatchWrite:Counter", Counter, 1);
	$ui__input_label__OR__input_which && _patch_write($scope0_id, "PatchWrite:Other", Other, 1);
	_patch_render($scope0_id, "__tests__/template.marko_0_input_label#5_input_which#6_Counter#7_Other#8/setup", (($fg__input_label ? " input_label" : "") + ($fg__input_which ? " input_which" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		input_label: _write_if($scope0_reason, 2) && ($ui__input_label__OR__input_which || $ui__input_label) && input.label,
		input_which: $wi__input_label && $ui__input_label__OR__input_which && input.which,
		Counter: $ui__input_label__OR__input_which && Counter,
		Other: $ui__input_label__OR__input_which && Other,
		"ClosureScopes:input_label/11": $wi__input_label && $input_label__closures
	}, "__tests__/template.marko", 0, {
		input_label: ["input.label"],
		input_which: ["input.which"],
		Counter: "1:9",
		Other: "6:9"
	}) || ($fg__input_label && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 1)) && _client_guard($scope0_reason, 2) && _patch_subscribers($scope0_id, "__tests__/template.marko_0_input_label#5/subscribers", "input_label"), $fg__input_which && $ui__input_label && _patch_write($scope0_id, "PatchMarkedWrite:input_which", input.which, !_server_guard($scope0_reason, 2)));
}, 1);
