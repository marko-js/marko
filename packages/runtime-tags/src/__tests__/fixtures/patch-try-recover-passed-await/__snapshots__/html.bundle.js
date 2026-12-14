// tags/wrap.marko
const $template = "<section><!></section>";
const $setup$1 = [[]];
_shells({ b: "b;D%;<section><!></section>" });
var wrap_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<section>");
	_dynamic_tag($scope0_id, "a", input.content, {}, 2, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_html("</section>");
	_scope($scope0_id, {});
});

// template.marko
const $setup = [
	[],
	[],
	["a>", $setup$1]
];
_shells({
	a5: "a5;D ;<em> </em>",
	a1: "a1",
	a2: [[[["Pa", "a5"]]], ";b%;<!><!><!>"],
	a6: [[[[
		"Tb",
		"a2",
		"a1"
	]]], ";D l%;<h2> </h2><!><!>"],
	a4: [[[["Pa", "a6"]]], ";b%;<!><!><!>"],
	a: [$setup, `;${((_w0) => `/${_w0}&`)("D%l")};${$template}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_promise = _client_guard($scope0_reason, 2), $wi__input_promise = _write_if($scope0_reason, 2), $cg__input_page = _client_guard($scope0_reason, 1), $wi__input_page__OR__input_promise = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_promise__closures = /* @__PURE__ */ new Set();
	const $input_page__closures = /* @__PURE__ */ new Set();
	_set_scope_reason(0);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	wrap_default({ content: _content("a4", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "a", input.page, (page) => {
			const $scope2_id = _scope_id();
			_html(`<h2>${_text_mark($scope2_id, "a", page, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</h2>`);
			_try($scope2_id, "b", () => {
				_scope_reason();
				const $scope3_id = _scope_id();
				_await($scope3_id, "a", input.promise, (value) => {
					const $scope5_id = _scope_id();
					_html(`<em>${_text_mark($scope5_id, "a", value, _write_guard($scope0_reason, 2), $scope0_reason, 2)}</em>`);
					_scope($scope5_id, {});
				}, 1, 0, 0, 0, $scope0_reason, 2);
				$cg__input_promise && _patch_render($scope3_id, "a0");
				$wi__input_promise && _subscribe(_unfilled_if($scope0_reason, 2) && $input_promise__closures, _scope($scope3_id, { _: _scope_with_id($scope2_id) }), $cg__input_promise && "a0", 0);
				$wi__input_promise && _resume_branch($scope3_id);
			}, void 0, (error) => {
				_scope_reason();
				const $scope4_id = _scope_id();
				_html(`<p>${_text_mark($scope4_id, "a", error.message, 1, 4, 0)}</p>`);
				_scope($scope4_id, {});
			}, 0, "a1", "a2");
			_scope($scope2_id, {});
		}, 1, 0, 0, 0, $scope0_reason, 1);
		$cg__input_page && _patch_render($scope1_id, "a3");
		$wi__input_page__OR__input_promise && _subscribe(_unfilled_if($scope0_reason, 1) && $input_page__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), $cg__input_page && "a3", 0);
		$wi__input_page__OR__input_promise && _resume_branch($scope1_id);
	}, $scope0_id, 0) });
	_patch_child_end();
	_scope($scope0_id, {
		g: $wi__input_promise && _unfilled_if($scope0_reason, 2) && $input_promise__closures,
		f: _write_if($scope0_reason, 1) && _unfilled_if($scope0_reason, 1) && $input_page__closures,
		a: _existing_scope($childScope)
	});
}, 1);
