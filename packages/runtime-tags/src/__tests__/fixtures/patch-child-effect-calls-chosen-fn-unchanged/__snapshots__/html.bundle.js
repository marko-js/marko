// tags/child.marko
const $template = "<span> </span>";
const $setup$1 = [[]];
_shells({ b: "b;D ;<span> </span>" });
var child_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_label = _write_guard($scope0_reason, 1), $fg__input_fn = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_html(`<span>${_text_mark($scope0_id, "a", input.label, $wg__input_label, $scope0_reason, 1)}</span>`);
	_script($scope0_id, "b0", $wg__input_label, $fg__input_fn);
	_scope($scope0_id, { d: input.fn }) || $fg__input_fn && _patch_write($scope0_id, "xd", input.fn, !_server_guard($scope0_reason, 0));
});

// template.marko
const $setup = [
	[],
	[],
	["a>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => `D/${_w0}&D m`)("D l")};${((_w0) => `<main>${_w0}<p> </p></main>`)($template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_pick = _unfilled_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let flag = 0;
	const fa = _resume_scoped(function() {
		flag = 1;
		const m = document.querySelector("main");
		m.dataset.a = String(+(m.dataset.a || 0) + 1);
	}, "a0", $scope0_id);
	const fb = _resume_scoped(function() {
		flag = 2;
		const m = document.querySelector("main");
		m.dataset.b = String(+(m.dataset.b || 0) + 1);
	}, "a1", $scope0_id);
	_html("<main>");
	_set_scope_reason(_updates_from($scope0_reason, 1) << 1 | _updates_from($scope0_reason, 0) << 3);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	child_default({
		label: input.x,
		fn: input.pick ? fa : fb
	});
	_patch_child_end();
	_html(`<p>${_text_mark($scope0_id, "b", flag, 1, 0, 0)}</p></main>`);
	$ui__input_pick && _patch_write($scope0_id, "wh", fa, 1);
	$ui__input_pick && _patch_write($scope0_id, "wi", fb, 1);
	_client_guard($scope0_reason, 1) && _patch_render($scope0_id, "a2");
	_scope($scope0_id, {
		h: $ui__input_pick && fa,
		i: $ui__input_pick && fb,
		a: _existing_scope($childScope)
	});
}, 1);
