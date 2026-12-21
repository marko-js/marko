// tags/child.marko
const $Pick_content__walks = "b%c";
const $Pick_content__template = "<!><!><!>";
const $template$1 = /*@__PURE__*/ ((_w0, _w1) => `<!>${_w0}${_w1}<button>t</button>`)($Pick_content__template, $Pick_content__template);
const $walks$1 = /*@__PURE__*/ ((_w0, _w1) => `b/${_w0}&/${_w1}& b`)($Pick_content__walks, $Pick_content__walks);
const $setup$1 = [[], ["__tests__/tags/child.marko/effect#0"]];
_shells({
	"__tests__/tags/child.marko/content#2": "__tests__/tags/child.marko/content#2",
	"__tests__/tags/child.marko": `__tests__/tags/child.marko !__tests__/tags/child.marko/effect#0;${((_w0, _w1) => `b/${_w0}&/${_w1}& b`)($Pick_content__walks, $Pick_content__walks)};${((_w0, _w1) => `<!>${_w0}${_w1}<button>t</button>`)($Pick_content__template, $Pick_content__template)}`
});
var child_default = _template("__tests__/tags/child.marko", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_tag = _updates_from($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let t = "b";
	const Pick = { content: _content("__tests__/tags/child.marko/content#1", ({ a, as: $temp_as }) => {
		const $scope1_id = _scope_id(), $scope1_page = _page_render();
		const $Pick_content__a__closures = new Set();
		const $scope1_reason = _scope_reason(), $ui__$temp_as = _unfilled_if($scope1_reason, 2), $wi__a__OR__$temp_as = _write_if($scope1_reason, 0);
		_dynamic_tag($scope1_id, "#text/0", $temp_as, {}, 2, _content_resume("__tests__/tags/child.marko/content#2", () => {
			const $scope2_id = _scope_id();
			const $scope2_reason = _scope_reason();
			_html(_text_mark($scope2_id, "#text/0", a, 0, $scope1_reason, 1));
			_unfilled_if($scope1_reason, 1) && _patch_subscribe($scope2_id, "__tests__/tags/child.marko/subscribe/a#3");
			_scope($scope2_id, { _: $wi__a__OR__$temp_as && _scope_with_id($scope1_id) }, "__tests__/tags/child.marko", "3:6");
		}, $scope1_id, ($scope) => [$scope && ($scope1_page || _filled_guard($scope1_reason, 1) && _patch_write($scope1_id, "PatchMarkedWrite:a", a) && _patch_subscribers($scope1_id, "__tests__/tags/child.marko/subscribers/a#5", "a"), { a })]), 0, _write_guard($scope1_reason, 2), $scope1_reason, 2);
		$wi__a__OR__$temp_as && _scope($scope1_id, { a: _write_if($scope1_reason, 2) && $ui__$temp_as && a }, "__tests__/tags/child.marko", "2:2", { a: "2:16" }) || _filled_guard($scope1_reason, 1) && $ui__$temp_as && _patch_write($scope1_id, "PatchMarkedWrite:a", a, 1) && _patch_subscribers($scope1_id, "__tests__/tags/child.marko/subscribers/a#5", "a");
	}, $scope0_id) };
	_set_scope_reason(34);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 1);
	Pick.content({
		a: 1,
		as: t
	});
	_patch_child_end();
	_set_scope_reason($uf__input_tag << 1 | $uf__input_tag << 5);
	const $childScope2 = _peek_scope_id($scope0_id, "#childScope/1", 2);
	Pick.content({
		a: 2,
		as: input.tag
	});
	_patch_child_end();
	_html(`<button>t</button>${_el_mark($scope0_id, "#button/2")}`);
	_script($scope0_id, "__tests__/tags/child.marko/effect#0");
	_patch_let($scope0_id, "__tests__/tags/child.marko/fill/t#4", t);
	_scope($scope0_id, {
		t,
		"#childScope/0": _existing_scope($childScope),
		"#childScope/1": _existing_scope($childScope2)
	}, "__tests__/tags/child.marko", 0, { t: "1:6" });
});

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>",
	"__tests__/template.marko/shell#0": [[
		[],
		[],
		["#childScope/0>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&`)($walks$1)};${/*@__PURE__*/ ((_w0) => `<!>${_w0}`)($template$1)}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_on = _unfilled_if($scope0_reason, 0), $fg__input_tag = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.on) {
			const $scope1_id = _scope_id();
			_set_scope_reason(_updates_from($scope0_reason, 1) << 1);
			const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
			child_default({ tag: input.tag });
			_patch_child_end();
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "__tests__/template.marko/setup/input_tag#1");
			_scope($scope1_id, {
				_: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id),
				"#childScope/0": _existing_scope($childScope)
			}, "__tests__/template.marko", "1:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/template.marko/shell#0"], $scope0_reason, 0);
	$fg__input_tag && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "__tests__/template.marko/setup/input_tag#1", "input_tag");
	_scope($scope0_id, { input_tag: _write_if($scope0_reason, 0) && ($ui__input_on || _unfilled_if($scope0_reason, 1)) && input.tag }, "__tests__/template.marko", 0, { input_tag: ["input.tag"] }) || $fg__input_tag && $ui__input_on && _patch_write($scope0_id, "PatchMarkedWrite:input_tag", input.tag, !_server_guard($scope0_reason, 1));
}, 1);
