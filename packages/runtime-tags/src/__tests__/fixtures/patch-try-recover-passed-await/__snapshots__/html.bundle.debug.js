// tags/wrap.marko
const $template$1 = "<section><!></section>";
const $walks$1 = "D%l";
const $setup$1 = [[]];
_shells({ "__tests__/tags/wrap.marko": "__tests__/tags/wrap.marko;D%;<section><!></section>" });
var wrap_default = _template("__tests__/tags/wrap.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<section>");
	_dynamic_tag($scope0_id, "#text/0", input.content, {}, 2, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_html("</section>");
	_scope($scope0_id, {}, "__tests__/tags/wrap.marko", 0);
});

// template.marko
const $template = $template$1;
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}&`)("D%l");
const $setup = [
	[],
	[],
	["#childScope/0>", $setup$1]
];
_shells({
	"__tests__/template.marko_5*content": "__tests__/template.marko_5*content;D ;<em> </em>",
	"__tests__/template.marko_4*content": "__tests__/template.marko_4*content",
	"__tests__/template.marko_3*content": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko_5*content"]]], ";b%;<!><!><!>"],
	"__tests__/template.marko_2*content": [[[[
		"PatchTryBody:#text/1",
		"__tests__/template.marko_3*content",
		"__tests__/template.marko_4*content"
	]]], ";D l%;<h2> </h2><!><!>"],
	"__tests__/template.marko_1*content": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko_2*content"]]], ";b%;<!><!><!>"],
	"__tests__/template.marko": [$setup, `;${((_w0) => `/${_w0}&`)("D%l")};${$template$1}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_promise = _client_guard($scope0_reason, 2), $wi__input_promise = _write_if($scope0_reason, 2), $cg__input_page = _client_guard($scope0_reason, 1), $wi__input_page__OR__input_promise = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_promise__closures = new Set();
	const $input_page__closures = new Set();
	_set_scope_reason(0);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	wrap_default({ content: _content("__tests__/template.marko_1*content", () => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "#text/0", input.page, (page) => {
			const $scope2_id = _scope_id();
			_html(`<h2>${_text_mark($scope2_id, "#text/0", page, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</h2>`);
			_try($scope2_id, "#text/1", () => {
				const $scope3_reason = _scope_reason();
				const $scope3_id = _scope_id();
				_await($scope3_id, "#text/0", input.promise, (value) => {
					const $scope5_id = _scope_id();
					_html(`<em>${_text_mark($scope5_id, "#text/0", value, _write_guard($scope0_reason, 2), $scope0_reason, 2)}</em>`);
					_scope($scope5_id, {}, "__tests__/template.marko", "5:8");
				}, 1, 0, 0, 0, $scope0_reason, 2);
				$cg__input_promise && _patch_render($scope3_id, "__tests__/template.marko_3_input_promise#0:4/subscribe");
				$wi__input_promise && _subscribe(_unfilled_if($scope0_reason, 2) && $input_promise__closures, _scope($scope3_id, { _: _scope_with_id($scope2_id) }, "__tests__/template.marko", "4:6"), $cg__input_promise && "__tests__/template.marko_3_input_promise#0:4/subscribe", 0);
				$wi__input_promise && _resume_branch($scope3_id);
			}, void 0, (error) => {
				const $scope4_reason = _scope_reason();
				const $scope4_id = _scope_id();
				_html(`<p>${_text_mark($scope4_id, "#text/0", error.message, 1, 4, 0)}</p>`);
				_scope($scope4_id, {}, "__tests__/template.marko", "6:8");
			}, 0, "__tests__/template.marko_4*content", "__tests__/template.marko_3*content");
			_scope($scope2_id, {}, "__tests__/template.marko", "2:4");
		}, 1, 0, 0, 0, $scope0_reason, 1);
		$cg__input_page && _patch_render($scope1_id, "__tests__/template.marko_1_input_page#0:3/subscribe");
		$wi__input_page__OR__input_promise && _subscribe(_unfilled_if($scope0_reason, 1) && $input_page__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "1:2"), $cg__input_page && "__tests__/template.marko_1_input_page#0:3/subscribe", 0);
		$wi__input_page__OR__input_promise && _resume_branch($scope1_id);
	}, $scope0_id, 0) });
	_patch_child_end();
	_scope($scope0_id, {
		"ClosureScopes:input_promise/6": $wi__input_promise && _unfilled_if($scope0_reason, 2) && $input_promise__closures,
		"ClosureScopes:input_page/5": _write_if($scope0_reason, 1) && _unfilled_if($scope0_reason, 1) && $input_page__closures,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/template.marko", 0);
}, 1);
