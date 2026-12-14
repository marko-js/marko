// tags/wrap.marko
const $template$1 = "<div><!></div>";
const $setup$2 = [[]];
_shells({ c: "c;D%;<div><!></div>" });
var wrap_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<div>");
	_dynamic_tag($scope0_id, "a", input.content, {}, 2, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_html("</div>");
	_scope($scope0_id, {});
});

// tags/panel.marko
const $D_content__walks = "b%c";
const $D_content__template = "<!><!><!>";
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($D_content__template);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($D_content__walks);
const $setup$1 = [["a>"]];
_shells({
	b1: "b1;D ;<em> </em>",
	b: `b a>;${((_w0) => `b/${_w0}&b`)($D_content__walks)};${((_w0) => `<!>${_w0}<!>`)($D_content__template)}`,
	b2: [[
		[],
		[],
		["a>", $setup$2]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)("D%l")};${$template$1}`]
});
var panel_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_show = _write_if($scope0_reason, 0), $cg__input_show = _client_guard($scope0_reason, 0), $wg__input_show = _write_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_show__closures = /* @__PURE__ */ new Set();
	const $global$1 = $global();
	const D = { content: _content("b3", ({ v }) => {
		const $scope1_id = _scope_id(), $scope1_page = _page_render(), $ui__input_show = _unfilled_if($scope0_reason, 0);
		let $D_content__z__closures;
		const $scope1_reason = _scope_reason();
		const z = v + $global$1.brand;
		_if(() => {
			if (input.show) {
				const $scope2_id = _scope_id();
				$D_content__z__closures ||= /* @__PURE__ */ new Set();
				_set_scope_reason(0);
				const $childScope = _peek_scope_id($scope2_id, "a", 0);
				wrap_default({ content: _content("b1", () => {
					_scope_reason();
					const $scope3_id = _scope_id(), $scope3_page = _page_render();
					_html(`<em>${_text_mark($scope3_id, "a", z, 1, 4, 0)}</em>`);
					_subscribe(_unfilled_if() && $D_content__z__closures, _scope($scope3_id, { _: ($scope3_page && _unfilled_if() || $wi__input_show) && _scope_with_id($scope2_id) }));
				}, $scope2_id, 0) });
				_patch_child_end();
				_scope($scope2_id, {
					_: ($scope1_page && _unfilled_if() || $wi__input_show) && _scope_with_id($scope1_id),
					a: _existing_scope($childScope)
				});
				return 0;
			}
		}, $scope1_id, "a", 1, $wg__input_show, 1, 0, 0, ["b2"], $scope0_reason, 0);
		_fill_global_subscribe("b4", $scope1_id);
		_filled_guard($scope1_reason, 0) && _unfilled_if() && _patch_write($scope1_id, "wd", v, 1);
		$cg__input_show && _patch_render($scope1_id, "b6");
		_subscribe($ui__input_show && $input_show__closures, _scope($scope1_id, {
			d: _unfilled_if() && v,
			f: $ui__input_show && z,
			_: $wi__input_show && _scope_with_id($scope0_id),
			g: $scope1_page && ($ui__input_show || _unfilled_if()) && $D_content__z__closures
		}), $cg__input_show && "b6", $wg__input_show) || $ui__input_show && _patch_write($scope1_id, "xf", z) && $cg__input_show && _patch_subscribers($scope1_id, "b5", "f");
		$wg__input_show || ($scope1_page || $wi__input_show) && _resume_branch($scope1_id);
	}, $scope0_id) };
	_set_scope_reason(0);
	const $childScope2 = _peek_scope_id($scope0_id, "a", 1);
	D.content({ v: "x" });
	_patch_child_end();
	_scope($scope0_id, {
		e: $wi__input_show && $input_show__closures,
		a: _existing_scope($childScope2)
	});
});

// template.marko
const $setup = [
	[],
	["a0"],
	["a>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => `b/${_w0}& b`)($walks)};${((_w0) => `<!>${_w0}<button class=toggle>toggle</button>`)($template)}`] });
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let show = true;
	_set_scope_reason(2);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	panel_default({ show });
	_patch_child_end();
	_html(`<button class=toggle>toggle</button>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "a0");
	_patch_let($scope0_id, "a1", show);
	_scope($scope0_id, {
		c: show,
		a: _existing_scope($childScope)
	});
}, 1);
