// tags/counter-box/index.marko
const $template = "<span> </span><button class=mode>b</button>";
const $walks = "D l b";
const $setup$1 = [[], ["b0"]];
_shells({ b: "b !b0;D l ;<span> </span><button class=mode>b</button>" });
_stateful_return("b");
var counter_box_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_onA = _filled_guard($scope0_reason, 0), $fg__input_onB = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let mode = "a";
	_html(`<span>${_text_mark($scope0_id, "a", mode)}</span><button class=mode>b</button>${_el_mark($scope0_id, "b")}`);
	const $return = mode;
	_script($scope0_id, "b0");
	(!_client_guard($scope0_reason, 0) || !_client_guard($scope0_reason, 1)) && _patch_render($scope0_id, "b1", (($fg__input_onA ? " e" : "") + ($fg__input_onB ? " f" : "")).slice(1));
	const $valueChange = _patch_bind($scope0_id, "wU", input.onA || void 0, 0, 0);
	_patch_let($scope0_id, "b2", mode);
	_scope($scope0_id, {
		e: input.onA,
		f: input.onB,
		g: mode,
		U: $valueChange
	}) || ($fg__input_onA && _patch_write($scope0_id, "xe", input.onA, !_server_guard($scope0_reason, 0)), $fg__input_onB && _patch_write($scope0_id, "xf", input.onB, !_server_guard($scope0_reason, 1)));
	return $return;
});

// template.marko
const $setup = [
	[],
	["a3"],
	["a>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => `0${_w0}&D l b`)($walks)};${((_w0) => `${_w0}<p> </p><button class=set>set</button>`)($template)}`] });
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let last = "none";
	_set_scope_reason(0);
	const $childScope = _peek_scope_id($scope0_id, "a", 0, 1);
	counter_box_default({
		onA: _resume_scoped(function(v) {
			last = "a" + v;
		}, "a0", $scope0_id),
		onB: _resume_scoped(function(v) {
			last = "b" + v;
		}, "a1", $scope0_id)
	});
	_var($scope0_id, "b", $childScope, "a2");
	_patch_child_end();
	_html(`<p>${_text_mark($scope0_id, "c", last, 1, 0, 0)}</p><button class=set>set</button>${_el_mark($scope0_id, "d")}`);
	_script($scope0_id, "a3");
	_scope($scope0_id, { a: _existing_scope($childScope) });
}, 1);
