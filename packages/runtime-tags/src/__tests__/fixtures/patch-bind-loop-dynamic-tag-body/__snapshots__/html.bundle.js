// tags/reveal.marko
const $template = "<button>show</button><!><!>";
const $walks = " b%c";
const $setup$1 = [[], ["c0"]];
_shells({ c: "c !c0; b%;<button>show</button><!><!>" });
var reveal_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_content = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let show = false;
	_html(`<button>show</button>${_el_mark($scope0_id, "a")}`);
	_if(() => {}, $scope0_id, "b");
	_script($scope0_id, "c0");
	$fg__input_content && _patch_render($scope0_id, "c2", "e");
	_patch_let($scope0_id, "c1", show);
	_scope($scope0_id, {
		e: input.content,
		f: show
	}) || $fg__input_content && _patch_write($scope0_id, "xe", input.content, !_server_guard($scope0_reason, 0));
});

// tags/card.marko
const $setup = [
	[],
	[],
	["a>", $setup$1]
];
_shells({ b: [$setup, `;${((_w0) => `D/${_w0}&l`)($walks)};${((_w0) => `<section>${_w0}</section>`)($template)}`] });
var card_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<section>");
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	reveal_default({ content: input.content });
	_patch_child_end();
	_html("</section>");
	_scope($scope0_id, { a: _existing_scope($childScope) });
});

// template.marko
_shells({
	a0: "a0",
	a: "a;b%;<!><!><!>",
	a2: "a2;b%;<!><!><!>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_rows = _client_guard($scope0_reason, 1), $wg__input_rows = _write_guard($scope0_reason, 1), $wi__input_wrap = _write_if($scope0_reason, 2), $wi__input_rows__OR__input_wrap = _write_if($scope0_reason, 0), $wi__input_rows = _write_if($scope0_reason, 1), $ui__input_rows = _unfilled_if($scope0_reason, 1), $fg__input_wrap = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	_for_of(input.rows, (row) => {
		const $scope1_id = _scope_id(), $ui__input_wrap = _unfilled_if($scope0_reason, 2);
		const $for_content__row_label__closures = /* @__PURE__ */ new Set();
		_filled_guard($scope0_reason, 1) && $ui__input_wrap && _patch_write($scope1_id, "xd", row?.label, !_server_guard($scope0_reason, 1)) && _patch_subscribers($scope1_id, "a4", "d");
		_dynamic_tag($scope1_id, "a", _client_renders($scope0_reason, 2) ? 0 : input.wrap ? card_default : "div", {}, 2, _content_resume("a0", () => {
			const $scope2_id = _scope_id();
			_scope_reason();
			_html(`<b>${_text_mark($scope2_id, "a", row.label, $wg__input_rows, $scope0_reason, 1)}</b>`);
			_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope2_id, "a1", $cg__input_rows);
			_subscribe(_unfilled_if($scope0_reason, 1) && $for_content__row_label__closures, _scope($scope2_id, { _: $wi__input_rows__OR__input_wrap && _scope_with_id($scope1_id) }), $cg__input_rows && "a1", $wg__input_rows);
			$wg__input_rows || _resume_branch($scope2_id);
		}, $scope1_id, ($scope) => [$scope && ($scope0_page || _filled_guard($scope0_reason, 1) && _patch_write($scope1_id, "xd", row?.label) && _patch_subscribers($scope1_id, "a4", "d"), { d: row?.label })]), 0, _write_guard($scope0_reason, 2), $scope0_reason, 2);
		_client_guard($scope0_reason, 2) && _patch_render($scope1_id, "a3");
		$wi__input_rows__OR__input_wrap && _scope($scope1_id, {
			d: $wi__input_wrap && ($ui__input_wrap || _unfilled_if($scope0_reason, 1)) && row?.label,
			_: $wi__input_wrap && _scope_with_id($scope0_id),
			g: $wi__input_rows && $for_content__row_label__closures
		});
	}, "id", $scope0_id, "a", 1, 1, 1, 0, 0, "a2", $scope0_reason, 1);
	$fg__input_wrap && $cg__input_rows && _patch_render($scope0_id, "a3", "e");
	_scope($scope0_id, { e: $wi__input_rows && ($ui__input_rows || _unfilled_if($scope0_reason, 2)) && input.wrap }) || $fg__input_wrap && $ui__input_rows && _patch_write($scope0_id, "xe", input.wrap, !_server_guard($scope0_reason, 2));
}, 1);
