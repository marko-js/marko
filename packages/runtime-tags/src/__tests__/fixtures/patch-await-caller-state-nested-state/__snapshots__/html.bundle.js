// tags/shows.marko
const $template = "<!><!><!>";
const $setup$1 = [[["Pa", "b5"]]];
_shells({
	b4: "b4;D%c%c%;<b><!> <!> <!></b>",
	b5: [[[["Pa", "b4"], "b2"]], ";b%;<!><!><!>"],
	b: [$setup$1, ";b%;<!><!><!>"]
});
var shows_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 2), $cg__input_promise = _client_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_label__closures = /* @__PURE__ */ new Set();
	const $p__closures = /* @__PURE__ */ new Set();
	let p = Promise.resolve("x");
	_await($scope0_id, "a", input.promise, (v) => {
		const $scope1_id = _scope_id();
		const $await_content__v__closures = /* @__PURE__ */ new Set();
		_await($scope1_id, "a", p, (x) => {
			const $scope2_id = _scope_id();
			_html(`<b>${_text_mark($scope2_id, "a", v, _write_guard($scope0_reason, 1), $scope0_reason, 1)} ${_text_mark($scope2_id, "b", x, 2)} ${_text_mark($scope2_id, "c", input.label, _write_guard($scope0_reason, 2) * 2, $scope0_reason, 2)}</b>`);
			_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope2_id, "b0", $cg__input_label);
			_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope2_id, "b1", $cg__input_promise);
			_subscribe(_unfilled_if($scope0_reason, 1) && $await_content__v__closures, _subscribe(_unfilled_if($scope0_reason, 2) && $input_label__closures, _scope($scope2_id, {}), $cg__input_label && "b0"), $cg__input_promise && "b1");
		}, 1, 1, 1);
		_subscribe($p__closures, _scope($scope1_id, { i: _write_if($scope0_reason, 1) && _unfilled_if($scope0_reason, 1) && $await_content__v__closures }), "b2", 0);
		_resume_branch($scope1_id);
	}, 1, 0, 1, 0, $scope0_reason, 1);
	_patch_let($scope0_id, "b3", p);
	_scope($scope0_id, {
		g: _write_if($scope0_reason, 2) && _unfilled_if($scope0_reason, 2) && $input_label__closures,
		h: $p__closures
	});
});

// template.marko
const $setup = [
	[],
	[],
	["a>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => `b/${_w0}&b`)("b%c")};${((_w0) => `<!>${_w0}<!>`)($template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let q = resolveAfter(1, 1);
	_set_scope_reason(14 | _updates_from($scope0_reason, 0) << 5);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	shows_default({
		promise: q,
		label: input.label
	});
	_patch_child_end();
	_patch_let($scope0_id, "a0", q);
	_scope($scope0_id, { a: _existing_scope($childScope) });
}, 1);
