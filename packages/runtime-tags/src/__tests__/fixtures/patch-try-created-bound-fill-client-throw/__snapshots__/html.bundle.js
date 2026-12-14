// tags/outer.marko
const $template = "<!><!><!>";
function boom(message) {
	throw new Error(message);
}
const $setup$1 = [[[
	"Ta",
	"b4",
	"b3"
]]];
_shells({
	b3: "b3",
	b4: "b4;b%;<!><!><!>",
	b: [$setup$1, ";b%;<!><!><!>"],
	b2: "b2 !;b%;<!><!><!>"
});
var outer_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_content = _client_guard($scope0_reason, 2), $ui__input_show = _unfilled_if($scope0_reason, 1), $cg__input_show = _client_guard($scope0_reason, 1), $wg__input_show = _write_guard($scope0_reason, 1), $wi__input_show__OR__input_content = _write_if($scope0_reason, 0), $ui__input_content = _unfilled_if($scope0_reason, 2), $wi__input_show = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_content__closures = /* @__PURE__ */ new Set();
	const $input_show__closures = /* @__PURE__ */ new Set();
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_if(() => {
			if (input.show) {
				const $scope2_id = _scope_id();
				let content = input.content;
				_if(() => {
					if (content) {
						const $scope4_id = _scope_id();
						_html(`<p>${_escape(boom("bound fill"))}</p>`);
						_scope($scope4_id, {});
						return 0;
					}
				}, $scope2_id, "a", 1, 1, 0, 0, 1);
				_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope2_id, "b0", $cg__input_content);
				_filled_guard($scope0_reason, 2) && _patch_let($scope2_id, "b1", content);
				_subscribe(_unfilled_if($scope0_reason, 2) && $input_content__closures, _scope($scope2_id, { _: $wi__input_show__OR__input_content && _scope_with_id($scope1_id) }), $cg__input_content && "b0");
				return 0;
			}
		}, $scope1_id, "a", 1, $wg__input_show, 1, 0, 0, ["b2"], $scope0_reason, 1);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "b5", $cg__input_show);
		$wi__input_show__OR__input_content && _subscribe(_unfilled_if($scope0_reason, 1) && $input_show__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), $cg__input_show && "b5", $wg__input_show);
		$wg__input_show || $wi__input_show__OR__input_content && _resume_branch($scope1_id);
	}, void 0, (err) => {
		_scope_reason();
		const $scope3_id = _scope_id();
		_html(`<b>${_text_mark($scope3_id, "a", err.message, 1, 4, 0)}</b>`);
		_scope($scope3_id, {});
	}, 0, "b3", "b4");
	_scope($scope0_id, {
		e: $wi__input_show && ($ui__input_show || $ui__input_content) && input.content,
		g: _write_if($scope0_reason, 2) && ($ui__input_content || $ui__input_show) && $input_content__closures,
		f: $wi__input_show && $ui__input_show && $input_show__closures
	}) || _filled_guard($scope0_reason, 2) && $ui__input_show && _patch_write($scope0_id, "xe", input.content, !_server_guard($scope0_reason, 2)) && $cg__input_show && _patch_subscribers($scope0_id, "b6", "e");
});

// template.marko
const $setup = [
	[],
	[],
	["a>", $setup$1]
];
_shells({
	a0: "a0",
	a: [$setup, `;${((_w0) => `b/${_w0}&b`)("b%c")};${((_w0) => `<!>${_w0}<!>`)($template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_show = _updates_from($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_set_scope_reason($uf__input_show << 1 | $uf__input_show << 3);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	outer_default({
		show: input.show,
		content: _content_resume("a0", () => {
			_scope_reason();
			_scope_id();
			_html("<em>content</em>");
		}, $scope0_id)
	});
	_patch_child_end();
	_scope($scope0_id, { a: _existing_scope($childScope) });
}, 1);
