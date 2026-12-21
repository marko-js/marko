// tags/wrap.marko
const $template$2 = "<div><!></div>";
const $walks$2 = "D%l";
const $setup$2 = [[]];
_shells({ "__tests__/tags/wrap.marko": "__tests__/tags/wrap.marko;D%;<div><!></div>" });
var wrap_default = _template("__tests__/tags/wrap.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<div>");
	_dynamic_tag($scope0_id, "#text/0", input.content, {}, 2, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_html("</div>");
	_scope($scope0_id, {}, "__tests__/tags/wrap.marko", 0);
});

// tags/panel.marko
const $D_content__walks = "b%c";
const $D_content__template = "<!><!><!>";
const $template$1 = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($D_content__template);
const $walks$1 = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($D_content__walks);
const $setup$1 = [["#childScope/0>"]];
_shells({
	"__tests__/tags/panel.marko/content#2": "__tests__/tags/panel.marko/content#2;D ;<em> </em>",
	"__tests__/tags/panel.marko": `__tests__/tags/panel.marko #childScope/0>;${((_w0) => `b/${_w0}&b`)($D_content__walks)};${((_w0) => `<!>${_w0}<!>`)($D_content__template)}`,
	"__tests__/tags/panel.marko/shell#5": [[
		[],
		[],
		["#childScope/0>", $setup$2]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)("D%l")};${$template$2}`]
});
var panel_default = _template("__tests__/tags/panel.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_show = _write_if($scope0_reason, 0), $cg__input_show = _client_guard($scope0_reason, 0), $wg__input_show = _write_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_show__closures = new Set();
	const $global$1 = $global();
	const D = { content: _content("__tests__/tags/panel.marko/content#0", ({ v }) => {
		const $scope1_id = _scope_id(), $scope1_page = _page_render(), $ui__input_show = _unfilled_if($scope0_reason, 0);
		let $D_content__z__closures;
		const $scope1_reason = _scope_reason();
		const z = v + $global$1.brand;
		_if(() => {
			if (input.show) {
				const $scope2_id = _scope_id();
				$D_content__z__closures ||= new Set();
				_set_scope_reason(0);
				const $childScope = _peek_scope_id($scope2_id, "#childScope/0", 0);
				wrap_default({ content: _content("__tests__/tags/panel.marko/content#2", () => {
					const $scope3_reason = _scope_reason();
					const $scope3_id = _scope_id(), $scope3_page = _page_render();
					_html(`<em>${_text_mark($scope3_id, "#text/0", z, 1, 4, 0)}</em>`);
					_subscribe(_unfilled_if() && $D_content__z__closures, _scope($scope3_id, { _: ($scope3_page && _unfilled_if() || $wi__input_show) && _scope_with_id($scope2_id) }, "__tests__/tags/panel.marko", "3:19"));
				}, $scope2_id, 0) });
				_patch_child_end();
				_scope($scope2_id, {
					_: ($scope1_page && _unfilled_if() || $wi__input_show) && _scope_with_id($scope1_id),
					"#childScope/0": _existing_scope($childScope)
				}, "__tests__/tags/panel.marko", "3:4");
				return 0;
			}
		}, $scope1_id, "#text/0", 1, $wg__input_show, 1, 0, 0, ["__tests__/tags/panel.marko/shell#5"], $scope0_reason, 0);
		_fill_global_subscribe("__tests__/tags/panel.marko/global/$global_brand#4", $scope1_id);
		_filled_guard($scope1_reason, 0) && _unfilled_if() && _patch_write($scope1_id, "PatchWrite:v", v, 1);
		$cg__input_show && _patch_render($scope1_id, "__tests__/tags/panel.marko/subscribe/input_show#1");
		_subscribe($ui__input_show && $input_show__closures, _scope($scope1_id, {
			v: _unfilled_if() && v,
			z: $ui__input_show && z,
			_: $wi__input_show && _scope_with_id($scope0_id),
			"ClosureScopes:z/6": $scope1_page && ($ui__input_show || _unfilled_if()) && $D_content__z__closures
		}, "__tests__/tags/panel.marko", "1:2", {
			v: "1:13",
			z: "2:10"
		}), $cg__input_show && "__tests__/tags/panel.marko/subscribe/input_show#1", $wg__input_show) || $ui__input_show && _patch_write($scope1_id, "PatchMarkedWrite:z", z) && $cg__input_show && _patch_subscribers($scope1_id, "__tests__/tags/panel.marko/subscribers/z#6", "z");
		$wg__input_show || ($scope1_page || $wi__input_show) && _resume_branch($scope1_id);
	}, $scope0_id) };
	_set_scope_reason(0);
	const $childScope2 = _peek_scope_id($scope0_id, "#childScope/0", 1);
	D.content({ v: "x" });
	_patch_child_end();
	_scope($scope0_id, {
		"ClosureScopes:input_show/4": $wi__input_show && $input_show__closures,
		"#childScope/0": _existing_scope($childScope2)
	}, "__tests__/tags/panel.marko", 0);
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<button class=toggle>toggle</button>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}& b`)($walks$1);
const $setup = [
	[],
	["__tests__/template.marko/effect#0"],
	["#childScope/0>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => `b/${_w0}& b`)($walks$1)};${((_w0) => `<!>${_w0}<button class=toggle>toggle</button>`)($template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let show = true;
	_set_scope_reason(2);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	panel_default({ show });
	_patch_child_end();
	_html(`<button class=toggle>toggle</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/show#1", show);
	_scope($scope0_id, {
		show,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { show: "1:6" });
}, 1);
