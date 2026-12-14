// template.marko
const $Card_content__walks = "D%b%l";
const $Card_content__template = "<p><!><!></p>";
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko_7*content": "__tests__/template.marko_7*content __tests__/template.marko_7_n#2:11/subscribe",
	"__tests__/template.marko_6*content": "__tests__/template.marko_6*content __tests__/template.marko_6_n#2:11/subscribe;D%c%;<i><!> <!></i>",
	"__tests__/template.marko_5*content": "__tests__/template.marko_5*content __tests__/template.marko_5_n#2:11/subscribe",
	"__tests__/template.marko_1*content": "__tests__/template.marko_1*content",
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>",
	"__tests__/template.marko_2*shell": `__tests__/template.marko_2*shell !__tests__/template.marko_2;${/*@__PURE__*/ ((_w0) => `D D l/${_w0}&%b%l`)($Card_content__walks)};${/*@__PURE__*/ ((_w0) => `<section><button> </button>${_w0}<!><!></section>`)($Card_content__template)}`,
	"__tests__/template.marko_3*shell": "__tests__/template.marko_3*shell;b%;<!><!><!>",
	"__tests__/template.marko_4*shell": "__tests__/template.marko_4*shell;b%;<!><!><!>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_rows = _client_guard($scope0_reason, 0), $wg__input_rows = _write_guard($scope0_reason, 0), $wi__input_rows = _write_if($scope0_reason, 0), $ui__input_rows2 = _unfilled_if($scope0_reason, 0);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const Card = { content: _content_resume("__tests__/template.marko_1*content", ({ label, content }) => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason(), $wg__label = _write_guard($scope1_reason, 1), $ui__label = _unfilled_if($scope1_reason, 1);
		_html(`<p>${_text_mark($scope1_id, "#text/0", label, $wg__label, $scope1_reason, 1)}`);
		_if(() => {
			if (label) {
				const $scope4_id = _scope_id();
				_dynamic_tag($scope4_id, "#text/0", content, {}, 2, 0, 0, _write_guard($scope1_reason, 2), $scope1_reason, 2);
				_write_if($scope1_reason, 0) && _scope($scope4_id, { _: _write_if($scope1_reason, 2) && _scope_with_id($scope1_id) }, "__tests__/template.marko", "2:15");
				return 0;
			}
		}, $scope1_id, "#text/1", 1, $wg__label, 1, 0, 0, ["__tests__/template.marko_4*shell"], $scope1_reason, 1);
		_html("</p>");
		_filled_guard($scope1_reason, 2) && $ui__label && _patch_write($scope1_id, "PatchWrite:content", content, 1);
		_scope($scope1_id, { content: $ui__label && content }, "__tests__/template.marko", "1:2", { content: "1:23" });
	}, $scope0_id) };
	_for_of(input.rows, (row) => {
		const $scope2_id = _scope_id(), $ui__input_rows = _unfilled_if($scope0_reason, 0);
		const $for_content__row_label__closures = new Set();
		const $for_content__n__closures = new Set();
		let n = 0;
		const Label = { content: _content_resume("__tests__/template.marko_5*content", () => {
			const $scope5_id = _scope_id();
			const $scope5_reason = _scope_reason();
			_html(`<em>${_text_mark($scope5_id, "#text/0", row.label, $wg__input_rows, $scope0_reason, 0)} ${_text_mark($scope5_id, "#text/1", n, 2)}</em>`);
			_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope5_id, "__tests__/template.marko_5_row_label#2:7/subscribe", $cg__input_rows);
			_subscribe($for_content__n__closures, _subscribe(_unfilled_if($scope0_reason, 0) && $for_content__row_label__closures, _scope($scope5_id, { _: _scope_with_id($scope2_id) }, "__tests__/template.marko", "6:4"), $cg__input_rows && "__tests__/template.marko_5_row_label#2:7/subscribe"), "__tests__/template.marko_5_n#2:11/subscribe");
		}, $scope2_id, ($scope) => $scope0_page ? [{ row_label: row?.label }] : []) };
		_html(`<section><button>${_text_mark($scope2_id, "#text/1", n)}</button>${_el_mark($scope2_id, "#button/0")}`);
		_set_scope_reason(0);
		const $childScope = _peek_scope_id($scope2_id, "#childScope/2", 1);
		Card.content({
			label: "direct",
			content: _content("__tests__/template.marko_6*content", () => {
				const $scope6_reason = _scope_reason();
				const $scope6_id = _scope_id();
				_html(`<i>${_text_mark($scope6_id, "#text/0", row.label, $wg__input_rows, $scope0_reason, 0)} ${_text_mark($scope6_id, "#text/1", n, 2)}</i>`);
				$cg__input_rows && _patch_render($scope6_id, "__tests__/template.marko_6_row_label#2:7/subscribe");
				_subscribe($for_content__n__closures, _subscribe(_unfilled_if($scope0_reason, 0) && $for_content__row_label__closures, _scope($scope6_id, {
					_: _scope_with_id($scope2_id),
					"ClosureSignalIndex:row_label/13": $wi__input_rows && 1,
					"ClosureSignalIndex:n/15": 1
				}, "__tests__/template.marko", "9:6"), $cg__input_rows && "__tests__/template.marko_6_row_label#2:7/subscribe"), "__tests__/template.marko_6_n#2:11/subscribe");
			}, $scope2_id, 0)
		});
		_patch_child_end();
		_dynamic_tag($scope2_id, "#text/3", _client_renders($scope0_reason, 0) ? 0 : row.card ? Card : "span", { label: "dynamic" }, 17, _content_resume("__tests__/template.marko_7*content", () => {
			const $scope7_id = _scope_id();
			const $scope7_reason = _scope_reason();
			_html(`<b>${_text_mark($scope7_id, "#text/0", row.label, $wg__input_rows, $scope0_reason, 0)} ${_text_mark($scope7_id, "#text/1", n, 2)}</b>`);
			_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope7_id, "__tests__/template.marko_7_row_label#2:7/subscribe", $cg__input_rows);
			_subscribe($for_content__n__closures, _subscribe(_unfilled_if($scope0_reason, 0) && $for_content__row_label__closures, _scope($scope7_id, {
				_: _scope_with_id($scope2_id),
				"ClosureSignalIndex:row_label/13": $wi__input_rows && 2,
				"ClosureSignalIndex:n/15": 2
			}, "__tests__/template.marko", "10:8"), $cg__input_rows && "__tests__/template.marko_7_row_label#2:7/subscribe"), "__tests__/template.marko_7_n#2:11/subscribe");
		}, $scope2_id, ($scope2) => $scope0_page ? [{ row_label: row?.label }] : []), 0, $wg__input_rows, $scope0_reason, 0, 0, void 0, 0, 0, "__tests__/template.marko_7*content");
		_for_of(row.tags, (tag) => {
			const $scope3_id = _scope_id();
			_dynamic_tag($scope3_id, "#text/0", _client_renders($scope0_reason, 0) ? 0 : row.card ? Card : "span", {
				label: tag,
				content: Label
			}, 25, 0, 0, $wg__input_rows, $scope0_reason, 0, 0, void 0, 0, 0, "__tests__/template.marko_5*content");
			!$cg__input_rows && _unfilled_if() && _patch_write($scope0_id, "PatchWrite:Card", Card);
			!$cg__input_rows && _unfilled_if() && _patch_write($scope2_id, "PatchWrite:Label", Label);
			$cg__input_rows && _patch_render($scope3_id, "__tests__/template.marko_3_Card#0:4_row_card#2:8_Label#2:12_tag#2/setup");
			$wi__input_rows && _scope($scope3_id, { _: _scope_with_id($scope2_id) }, "__tests__/template.marko", "11:6");
		}, 0, $scope2_id, "#text/4", 1, 1, 1, 0, 0, "__tests__/template.marko_3*shell", $scope0_reason, 0);
		_html("</section>");
		_script($scope2_id, "__tests__/template.marko_2");
		$ui__input_rows && _patch_write($scope2_id, "PatchWrite:Label", Label, 1);
		!$cg__input_rows && _unfilled_if() && _patch_write($scope0_id, "PatchWrite:Card", Card);
		$cg__input_rows && _patch_render($scope2_id, "__tests__/template.marko_2_Card#0:4_row_card#8/setup");
		_patch_let($scope2_id, "__tests__/template.marko_2_n#11/fill", n);
		_scope($scope2_id, {
			n,
			Label: $ui__input_rows && Label,
			_: $wi__input_rows && _scope_with_id($scope0_id),
			"ClosureScopes:row_label/13": $wi__input_rows && $for_content__row_label__closures,
			"ClosureScopes:n/15": $for_content__n__closures,
			"#childScope/2": _existing_scope($childScope)
		}, "__tests__/template.marko", "4:2", {
			n: "5:8",
			Label: "6:11"
		});
		_filled_guard($scope0_reason, 0) && (_client_branch_if("__tests__/template.marko_5*content", $scope2_id) || $cg__input_rows || _client_branch_if("__tests__/template.marko_7*content", $scope2_id)) && _patch_write($scope2_id, "PatchMarkedWrite:row_label", row?.label, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope2_id, "__tests__/template.marko_2_row_label#7/subscribers", "row_label");
	}, "id", $scope0_id, "#text/0", 1, 1, 1, 0, 0, "__tests__/template.marko_2*shell", $scope0_reason, 0);
	$ui__input_rows2 && _patch_write($scope0_id, "PatchWrite:Card", Card, 1);
	_scope($scope0_id, { Card: $ui__input_rows2 && Card }, "__tests__/template.marko", 0, { Card: "1:9" });
}, 1);
