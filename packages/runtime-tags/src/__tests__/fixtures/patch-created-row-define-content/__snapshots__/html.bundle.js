// template.marko
const $Card_content__walks = "D%b%l";
const $Card_content__template = "<p><!><!></p>";
_shells({
	a8: "a8 a10",
	a5: "a5 a7;D%c%;<i><!> <!></i>",
	a2: "a2 a4",
	a0: "a0",
	a: "a;b%;<!><!><!>",
	a11: `a11 !a1;${/*@__PURE__*/ ((_w0) => `D D l/${_w0}&%b%l`)($Card_content__walks)};${/*@__PURE__*/ ((_w0) => `<section><button> </button>${_w0}<!><!></section>`)($Card_content__template)}`,
	a14: "a14;b%;<!><!><!>",
	a17: "a17;b%;<!><!><!>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_rows = _client_guard($scope0_reason, 0), $wg__input_rows = _write_guard($scope0_reason, 0), $wi__input_rows = _write_if($scope0_reason, 0), $ui__input_rows2 = _unfilled_if($scope0_reason, 0);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const Card = { content: _content_resume("a0", ({ label, content }) => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason(), $wg__label = _write_guard($scope1_reason, 1), $ui__label = _unfilled_if($scope1_reason, 1);
		_html(`<p>${_text_mark($scope1_id, "a", label, $wg__label, $scope1_reason, 1)}`);
		_if(() => {
			if (label) {
				const $scope4_id = _scope_id();
				_dynamic_tag($scope4_id, "a", content, {}, 2, 0, 0, _write_guard($scope1_reason, 2), $scope1_reason, 2);
				_write_if($scope1_reason, 0) && _scope($scope4_id, { _: _write_if($scope1_reason, 2) && _scope_with_id($scope1_id) });
				return 0;
			}
		}, $scope1_id, "b", 1, $wg__label, 1, 0, 0, ["a17"], $scope1_reason, 1);
		_html("</p>");
		_filled_guard($scope1_reason, 2) && $ui__label && _patch_write($scope1_id, "wf", content, 1);
		_scope($scope1_id, { f: $ui__label && content });
	}, $scope0_id) };
	_for_of(input.rows, (row) => {
		const $scope2_id = _scope_id(), $ui__input_rows = _unfilled_if($scope0_reason, 0);
		const $for_content__row_label__closures = /* @__PURE__ */ new Set();
		const $for_content__n__closures = /* @__PURE__ */ new Set();
		let n = 0;
		const Label = { content: _content_resume("a2", () => {
			const $scope5_id = _scope_id();
			_scope_reason();
			_html(`<em>${_text_mark($scope5_id, "a", row.label, $wg__input_rows, $scope0_reason, 0)} ${_text_mark($scope5_id, "b", n, 2)}</em>`);
			_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope5_id, "a3", $cg__input_rows);
			_subscribe($for_content__n__closures, _subscribe(_unfilled_if($scope0_reason, 0) && $for_content__row_label__closures, _scope($scope5_id, { _: _scope_with_id($scope2_id) }), $cg__input_rows && "a3"), "a4");
		}, $scope2_id, ($scope) => [$scope && ($scope0_page || _filled_guard($scope0_reason, 0) && _patch_write($scope2_id, "xh", row?.label) && _patch_subscribers($scope2_id, "a19", "h"), { h: row?.label })]) };
		_html(`<section><button>${_text_mark($scope2_id, "b", n)}</button>${_el_mark($scope2_id, "a")}`);
		_set_scope_reason(0);
		const $childScope = _peek_scope_id($scope2_id, "c", 1);
		Card.content({
			label: "direct",
			content: _content("a5", () => {
				_scope_reason();
				const $scope6_id = _scope_id();
				_html(`<i>${_text_mark($scope6_id, "a", row.label, $wg__input_rows, $scope0_reason, 0)} ${_text_mark($scope6_id, "b", n, 2)}</i>`);
				$cg__input_rows && _patch_render($scope6_id, "a6");
				_subscribe($for_content__n__closures, _subscribe(_unfilled_if($scope0_reason, 0) && $for_content__row_label__closures, _scope($scope6_id, {
					_: _scope_with_id($scope2_id),
					Cn: $wi__input_rows && 1,
					Cp: 1
				}), $cg__input_rows && "a6"), "a7");
			}, $scope2_id, 0)
		});
		_patch_child_end();
		_dynamic_tag($scope2_id, "d", _client_renders($scope0_reason, 0) ? 0 : row.card ? Card : "span", { label: "dynamic" }, 17, _content_resume("a8", () => {
			const $scope7_id = _scope_id();
			_scope_reason();
			_html(`<b>${_text_mark($scope7_id, "a", row.label, $wg__input_rows, $scope0_reason, 0)} ${_text_mark($scope7_id, "b", n, 2)}</b>`);
			_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope7_id, "a9", $cg__input_rows);
			_subscribe($for_content__n__closures, _subscribe(_unfilled_if($scope0_reason, 0) && $for_content__row_label__closures, _scope($scope7_id, {
				_: _scope_with_id($scope2_id),
				Cn: $wi__input_rows && 2,
				Cp: 2
			}), $cg__input_rows && "a9"), "a10");
		}, $scope2_id, ($scope2) => [$scope2 && ($scope0_page || _filled_guard($scope0_reason, 0) && _patch_write($scope2_id, "xh", row?.label) && _patch_subscribers($scope2_id, "a19", "h"), { h: row?.label })]), 0, $wg__input_rows, $scope0_reason, 0);
		_for_of(row.tags, (tag) => {
			const $scope3_id = _scope_id();
			_dynamic_tag($scope3_id, "a", _client_renders($scope0_reason, 0) ? 0 : row.card ? Card : "span", {
				label: tag,
				content: Label
			}, 25, 0, 0, $wg__input_rows, $scope0_reason, 0);
			!$cg__input_rows && _unfilled_if() && _patch_write($scope0_id, "we", Card);
			!$cg__input_rows && _unfilled_if() && _patch_write($scope2_id, "wm", Label);
			$cg__input_rows && _patch_render($scope3_id, "a16");
			$wi__input_rows && _scope($scope3_id, { _: _scope_with_id($scope2_id) });
		}, 0, $scope2_id, "e", 1, 1, 1, 0, 0, "a14", $scope0_reason, 0);
		_html("</section>");
		_script($scope2_id, "a1");
		$ui__input_rows && _patch_write($scope2_id, "wm", Label, 1);
		!$cg__input_rows && _unfilled_if() && _patch_write($scope0_id, "we", Card);
		$cg__input_rows && _patch_render($scope2_id, "a13");
		_patch_let($scope2_id, "a12", n);
		_scope($scope2_id, {
			l: n,
			m: $ui__input_rows && Label,
			_: $wi__input_rows && _scope_with_id($scope0_id),
			n: $wi__input_rows && $for_content__row_label__closures,
			p: $for_content__n__closures,
			c: _existing_scope($childScope)
		});
	}, "id", $scope0_id, "a", 1, 1, 1, 0, 0, "a11", $scope0_reason, 0);
	$ui__input_rows2 && _patch_write($scope0_id, "we", Card, 1);
	_scope($scope0_id, { e: $ui__input_rows2 && Card });
}, 1);
