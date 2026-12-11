// tags/show-await.marko
const $template = "<!><!><!>";
const $setup$1 = [[["Pa", "b0"]]];
_shells({
	b0: "b0;D ;<b> </b>",
	b: [$setup$1, ";b%;<!><!><!>"]
});
var show_await_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_await($scope0_id, "a", input.promise, (y) => {
		const $scope1_id = _scope_id();
		_html(`<b>${_text_mark($scope1_id, "a", y, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</b>`);
		_scope($scope1_id, {});
	}, 1, 0, 1, 0, $scope0_reason, 0);
});

// template.marko
const $setup = [[[
	"Ta",
	"a3",
	"",
	"a6"
]]];
_shells({
	a2: "a2;D l%;<p> </p><!><!>",
	a3: [[[["Pa", "a2"]]], ";b%;<!><!><!>"],
	a: [$setup, ";b%;<!><!><!>"],
	a1: [[
		["a0"],
		[],
		["a>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c")};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_show = _client_guard($scope0_reason, 2), $wg__input_data = _write_guard($scope0_reason, 1), $wg__input_show = _write_guard($scope0_reason, 2), $wi__input_show = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $q__closures = /* @__PURE__ */ new Set();
	const $input_show__closures = /* @__PURE__ */ new Set();
	const $input_data__closures = /* @__PURE__ */ new Set();
	let q = input.inner;
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "a", input.data, (x) => {
			const $scope2_id = _scope_id();
			_html(`<p>${_text_mark($scope2_id, "a", x, $wg__input_data, $scope0_reason, 1)}</p>`);
			_if(() => {
				if (input.show) {
					const $scope3_id = _scope_id();
					_set_scope_reason(2);
					const $childScope = _peek_scope_id($scope3_id, "a", 0);
					show_await_default({ promise: q });
					_patch_child_end();
					_subscribe($q__closures, _scope($scope3_id, {
						_: _scope_with_id($scope2_id),
						a: _existing_scope($childScope)
					}), "a0", 0);
					_resume_branch($scope3_id);
					return 0;
				}
			}, $scope2_id, "b", 1, $wg__input_show, 1, 0, 0, ["a1"], $scope0_reason, 2);
			_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope2_id, "a4", $cg__input_show);
			_subscribe(_unfilled_if($scope0_reason, 2) && $input_show__closures, _scope($scope2_id, {}), $cg__input_show && "a4", $wg__input_data || $wg__input_show);
			$wg__input_data || $wg__input_show || _resume_branch($scope2_id);
		}, 1, 0, 1, 0, $scope0_reason, 1);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "a5", 1);
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_data__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), _client_guard($scope0_reason, 1) && "a5", 0);
		_resume_branch($scope1_id);
	}, () => {
		_scope_reason();
		_scope_id();
		_html("<em>loading</em>");
	}, void 0, "a6");
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "a7", q);
	_scope($scope0_id, {
		g: $wi__input_show && q,
		j: $q__closures,
		i: $wi__input_show && _unfilled_if($scope0_reason, 2) && $input_show__closures,
		h: _write_if($scope0_reason, 1) && _unfilled_if($scope0_reason, 1) && $input_data__closures
	});
}, 1);
