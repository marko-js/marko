// tags/loader.marko
const $template = "<div class=ld><!></div>";
const $setup$1 = [[["Pa", "b0"]]];
_shells({
	b0: "b0;D ;<em> </em>",
	b: [$setup$1, ";D%;<div class=ld><!></div>"]
});
var loader_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<div class=ld>");
	_await($scope0_id, "a", input.promise, (v) => {
		const $scope1_id = _scope_id();
		_html(`<em>${_text_mark($scope1_id, "a", v, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</em>`);
		_scope($scope1_id, {});
	}, 1, 0, 1, 0, $scope0_reason, 0);
	_html("</div>");
});

// template.marko
const $setup = [[[
	"Ta",
	"a2",
	"a1"
]]];
_shells({
	a1: "a1",
	a2: [[
		[],
		[],
		["a>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)("D%l")};${$template}`],
	a: [$setup, ";D%;<main><!></main>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_promise = _client_guard($scope0_reason, 0), $wi__input_promise = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_promise__closures = /* @__PURE__ */ new Set();
	_html("<main>");
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_set_scope_reason(_updates_from($scope0_reason, 0) << 1);
		const $childScope = _peek_scope_id($scope1_id, "a", 0);
		loader_default({ promise: input.promise });
		_patch_child_end();
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "a0", $cg__input_promise);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_promise__closures, _scope($scope1_id, {
			_: $wi__input_promise && _scope_with_id($scope0_id),
			a: _existing_scope($childScope)
		}), $cg__input_promise && "a0", 0);
		_resume_branch($scope1_id);
	}, void 0, (err) => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_html(`<b>${_text_mark($scope2_id, "a", err.message, 1, 4, 0)}</b>`);
		_scope($scope2_id, {});
	}, 0, "a1", "a2");
	_html("</main>");
	_scope($scope0_id, { e: $wi__input_promise && _unfilled_if($scope0_reason, 0) && $input_promise__closures });
}, 1);
