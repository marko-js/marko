// template.marko
const $Inner_content__walks = "b%c";
const $Inner_content__template = "<!><!><!>";
const $Outer_content__walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($Inner_content__walks);
const $Outer_content__template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($Inner_content__template);
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<button>+</button>`)($Outer_content__template);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}& b`)($Outer_content__walks);
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({
	"__tests__/template.marko": `__tests__/template.marko !__tests__/template.marko/effect#0;${((_w0) => `b/${_w0}& b`)($Outer_content__walks)};${((_w0) => `<!>${_w0}<button>+</button>`)($Outer_content__template)}`,
	"__tests__/template.marko/shell#5": "__tests__/template.marko/shell#5;b%;<!><!><!>",
	"__tests__/template.marko/shell#6": "__tests__/template.marko/shell#6;D ;<em> </em>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let count = 0;
	const Inner = { content: _content("__tests__/template.marko/content#1", ({ v, show }) => {
		const $scope1_id = _scope_id();
		let $Inner_content__v__closures;
		const $scope1_reason = _scope_reason(), $wg__v = _write_guard($scope1_reason, 1), $wi__v__OR__show = _write_if($scope1_reason, 0);
		_if(() => {
			if (show) {
				const $scope3_id = _scope_id();
				$Inner_content__v__closures ||= new Set();
				_for_of([1, 2], (i) => {
					const $scope4_id = _scope_id();
					_html(`<em>${_text_mark($scope4_id, "#text/0", v, $wg__v, $scope1_reason, 1)}</em>`);
					_patch_render($scope4_id, "__tests__/template.marko/subscribe/v#3");
					_subscribe($Inner_content__v__closures, _scope($scope4_id, { _: $wi__v__OR__show && _scope_with_id($scope3_id) }, "__tests__/template.marko", "4:6"), "__tests__/template.marko/subscribe/v#3", $wg__v);
				}, 0, $scope3_id, "#text/0", 1, 1, 1, 0, 0, "__tests__/template.marko/shell#6", 0, 0);
				_scope($scope3_id, { _: $wi__v__OR__show && _scope_with_id($scope1_id) }, "__tests__/template.marko", "3:4");
				return 0;
			}
		}, $scope1_id, "#text/0", 1, _write_guard($scope1_reason, 2), 1, 0, 0, ["__tests__/template.marko/shell#5"], $scope1_reason, 2);
		$wi__v__OR__show && _scope($scope1_id, {
			v: _write_if($scope1_reason, 2) && v,
			"ClosureScopes:v/5": _write_if($scope1_reason, 1) && $Inner_content__v__closures
		}, "__tests__/template.marko", "2:2", { v: "2:17" });
	}, $scope0_id) };
	const Outer = { content: _content("__tests__/template.marko/content#2", ({ v, show }) => {
		const $scope2_id = _scope_id();
		const $scope2_reason = _scope_reason();
		_set_scope_reason(14 | _updates_from($scope2_reason, 2) << 5);
		const $childScope = _peek_scope_id($scope2_id, "#childScope/0", 0);
		Inner.content({
			v,
			show
		});
		_patch_child_end();
		_scope($scope2_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/template.marko", "7:2");
	}, $scope0_id) };
	_set_scope_reason(14 | _updates_from($scope0_reason, 0) << 5);
	const $childScope2 = _peek_scope_id($scope0_id, "#childScope/0", 1);
	Outer.content({
		v: count,
		show: input.show
	});
	_patch_child_end();
	_html(`<button>+</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/count#4", count);
	_scope($scope0_id, {
		count,
		"#childScope/0": _existing_scope($childScope2)
	}, "__tests__/template.marko", 0, { count: "1:6" });
}, 1);
