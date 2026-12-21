// tags/child.marko
const $template$1 = "<span> </span>";
const $walks$1 = "D l";
const $setup$1 = [[]];
_shells({ "__tests__/tags/child.marko": "__tests__/tags/child.marko;D ;<span> </span>" });
var child_default = _template("__tests__/tags/child.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_label = _write_guard($scope0_reason, 1), $fg__input_fn = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_html(`<span>${_text_mark($scope0_id, "#text/0", input.label, $wg__input_label, $scope0_reason, 1)}</span>`);
	_script($scope0_id, "__tests__/tags/child.marko/effect/fn#0", $wg__input_label, $fg__input_fn);
	_scope($scope0_id, { fn: input.fn }, "__tests__/tags/child.marko", 0, { fn: "1:10" }) || $fg__input_fn && _patch_write($scope0_id, "PatchMarkedWrite:fn", input.fn, !_server_guard($scope0_reason, 0));
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<main>${_w0}<p> </p></main>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `D/${_w0}&D m`)("D l");
const $setup = [
	[],
	[],
	["#childScope/0>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => `D/${_w0}&D m`)("D l")};${((_w0) => `<main>${_w0}<p> </p></main>`)($template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_pick = _unfilled_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let flag = 0;
	const fa = _resume_scoped(function() {
		flag = 1;
		const m = document.querySelector("main");
		m.dataset.a = String(+(m.dataset.a || 0) + 1);
	}, "__tests__/template.marko/fn/$fa#0", $scope0_id);
	const fb = _resume_scoped(function() {
		flag = 2;
		const m = document.querySelector("main");
		m.dataset.b = String(+(m.dataset.b || 0) + 1);
	}, "__tests__/template.marko/fn/$fb#1", $scope0_id);
	_html("<main>");
	_set_scope_reason(_updates_from($scope0_reason, 1) << 1 | _updates_from($scope0_reason, 0) << 3);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	child_default({
		label: input.x,
		fn: input.pick ? fa : fb
	});
	_patch_child_end();
	_html(`<p>${_text_mark($scope0_id, "#text/1", flag, 1, 0, 0)}</p></main>`);
	$ui__input_pick && _patch_write($scope0_id, "PatchWrite:fa", fa, 1);
	$ui__input_pick && _patch_write($scope0_id, "PatchWrite:fb", fb, 1);
	_client_guard($scope0_reason, 1) && _patch_render($scope0_id, "__tests__/template.marko/setup/input_pick+fa+fb#2");
	_scope($scope0_id, {
		fa: $ui__input_pick && fa,
		fb: $ui__input_pick && fb,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, {
		fa: "2:8",
		fb: "3:8"
	});
}, 1);
