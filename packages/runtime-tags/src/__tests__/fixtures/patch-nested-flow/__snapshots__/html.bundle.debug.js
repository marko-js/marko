// tags/badge.marko
const $template$1 = "<footer><span><!> (<!>)</span><button>ack</button></footer>";
const $walks$1 = "E%c%l l";
const $setup$1 = [[], ["__tests__/tags/badge.marko_0"]];
_shells({ "__tests__/tags/badge.marko": "__tests__/tags/badge.marko !__tests__/tags/badge.marko_0;E%c%l ;<footer><span><!> (<!>)</span><button>ack</button></footer>" });
var badge_default = _template("__tests__/tags/badge.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let seen = 0;
	_html(`<footer><span>${_text_mark($scope0_id, "#text/0", input.label, _write_guard($scope0_reason, 0), $scope0_reason, 0)} (${_text_mark($scope0_id, "#text/1", seen, 2)})</span><button>ack</button>${_el_mark($scope0_id, "#button/2")}</footer>`);
	_script($scope0_id, "__tests__/tags/badge.marko_0");
	_patch_let($scope0_id, "__tests__/tags/badge.marko_0_seen#6/fill", seen);
	_scope($scope0_id, { seen }, "__tests__/tags/badge.marko", 0, { seen: "1:6" });
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<main><ul></ul><!>${_w0}</main>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `D b%b/${_w0}&l`)($walks$1);
const $setup = [
	[],
	[],
	["#childScope/2>", $setup$1]
];
_shells({
	"__tests__/template.marko": [$setup, `;${((_w0) => `D b%b/${_w0}&l`)($walks$1)};${((_w0) => `<main><ul></ul><!>${_w0}</main>`)($template$1)}`],
	"__tests__/template.marko_1*shell": "__tests__/template.marko_1*shell;D%b%;<section><!><!></section>",
	"__tests__/template.marko_2*shell": "__tests__/template.marko_2*shell;D ;<small> </small>",
	"__tests__/template.marko_3*shell": "__tests__/template.marko_3*shell;D%b%;<li><!><!></li>",
	"__tests__/template.marko_4*shell": "__tests__/template.marko_4*shell,<em>on sale</em>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_items = _write_guard($scope0_reason, 1), $cg__input_detail = _client_guard($scope0_reason, 3), $wg__input_detail = _write_guard($scope0_reason, 3), $wi__input_summary__OR__input_detail = _write_if($scope0_reason, 0), $wg__input_summary = _write_guard($scope0_reason, 2), $ui__input_summary = _unfilled_if($scope0_reason, 2), $ui__input_detail = _unfilled_if($scope0_reason, 3), $cg__input_summary = _client_guard($scope0_reason, 2), $fg__input_detail = _filled_guard($scope0_reason, 3);
	const $scope0_id = _scope_id();
	let $input_detail__closures;
	_html("<main><ul>");
	_for_of(input.items, (item) => {
		const $scope3_id = _scope_id();
		_html(`<li>${_text_mark($scope3_id, "#text/0", item.label, $wg__input_items, $scope0_reason, 1)}`);
		_if(() => {
			if (item.sale) {
				const $scope4_id = _scope_id();
				_html("<em>on sale</em>");
				_write_if($scope0_reason, 1) && _scope($scope4_id, {}, "__tests__/template.marko", "6:10");
				return 0;
			}
		}, $scope3_id, "#text/1", 1, $wg__input_items, 1, 0, 0, ["__tests__/template.marko_4*shell"], $scope0_reason, 1);
		_html("</li>");
		_scope($scope3_id, {}, "__tests__/template.marko", "3:6");
	}, "id", $scope0_id, "#ul/0", 1, 1, 1, 0, 0, "__tests__/template.marko_3*shell", $scope0_reason, 1);
	_html(`</ul>${_el_mark($scope0_id, "#ul/0")}`);
	_if(() => {
		if (input.summary) {
			const $scope1_id = _scope_id();
			$input_detail__closures ||= new Set();
			_html(`<section>${_text_mark($scope1_id, "#text/0", input.summary, $wg__input_summary, $scope0_reason, 2)}`);
			_if(() => {
				if (input.detail) {
					const $scope2_id = _scope_id();
					_html(`<small>${_text_mark($scope2_id, "#text/0", input.detail, $wg__input_detail, $scope0_reason, 3)}</small>`);
					_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope2_id, "__tests__/template.marko_2_input_detail#0:7/subscribe", $cg__input_detail);
					_subscribe(_unfilled_if($scope0_reason, 3) && $input_detail__closures, _scope($scope2_id, { _: $wi__input_summary__OR__input_detail && _scope_with_id($scope1_id) }, "__tests__/template.marko", "15:8"), $cg__input_detail && "__tests__/template.marko_2_input_detail#0:7/subscribe", $wg__input_detail);
					$wg__input_detail || _resume_branch($scope2_id);
					return 0;
				}
			}, $scope1_id, "#text/1", 1, $wg__input_detail, 1, 0, 0, ["__tests__/template.marko_2*shell"], $scope0_reason, 3);
			_html("</section>");
			$cg__input_summary && _patch_render($scope1_id, "__tests__/template.marko_1_input_summary#0:6/setup");
			$cg__input_detail && _patch_render($scope1_id, "__tests__/template.marko_1_input_detail#0:7/setup");
			_scope($scope1_id, { _: $wi__input_summary__OR__input_detail && _scope_with_id($scope0_id) }, "__tests__/template.marko", "12:4");
			return 0;
		}
	}, $scope0_id, "#text/1", 1, $wg__input_summary, 1, 0, 0, ["__tests__/template.marko_1*shell"], $scope0_reason, 2);
	_set_scope_reason(_updates_from($scope0_reason, 4) << 1);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/2", 0);
	badge_default({ label: input.badge });
	_patch_child_end();
	_html("</main>");
	$fg__input_detail && $cg__input_summary && _patch_render($scope0_id, "__tests__/template.marko_1_input_detail#0:7/setup", "input_detail");
	_scope($scope0_id, {
		input_detail: _write_if($scope0_reason, 2) && ($ui__input_summary || $ui__input_detail) && input.detail,
		"ClosureScopes:input_detail/10": _write_if($scope0_reason, 3) && ($ui__input_detail || $ui__input_summary) && $input_detail__closures,
		"#childScope/2": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { input_detail: ["input.detail"] }) || $fg__input_detail && $ui__input_summary && _patch_write($scope0_id, "PatchMarkedWrite:input_detail", input.detail, !_server_guard($scope0_reason, 3)) && $cg__input_summary && _patch_subscribers($scope0_id, "__tests__/template.marko_0_input_detail#7/subscribers", "input_detail");
}, 1);
