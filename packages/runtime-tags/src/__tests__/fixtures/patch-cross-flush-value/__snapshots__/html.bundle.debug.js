// tags/tagged/index.marko
const $template$1 = "<button><!>:<!></button>";
const $walks$1 = " D%c%l";
const $setup$1 = [[], ["__tests__/tags/tagged/index.marko/effect#0"]];
_shells({ "__tests__/tags/tagged/index.marko": "__tests__/tags/tagged/index.marko !__tests__/tags/tagged/index.marko/effect#0; D%c%;<button><!>:<!></button>" });
var tagged_default = _template("__tests__/tags/tagged/index.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let count = 0;
	_html(`<button${_attr("id", input.id, $scope0_id, "#button/0", $scope0_reason, 0)}>${_text_mark($scope0_id, "#text/1", input.tag.name, _write_guard($scope0_reason, 2), $scope0_reason, 2)}:${_text_mark($scope0_id, "#text/2", count, 2)}</button>${_el_mark($scope0_id, "#button/0")}`);
	_script($scope0_id, "__tests__/tags/tagged/index.marko/effect#0");
	_patch_let($scope0_id, "__tests__/tags/tagged/index.marko/fill/count#1", count);
	_scope($scope0_id, {
		input_tag: input.tag,
		count
	}, "__tests__/tags/tagged/index.marko", 0, {
		input_tag: ["input.tag"],
		count: "1:6"
	}) || _filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_tag", input.tag, !_server_guard($scope0_reason, 1));
});

// template.marko
const $template = "<!><!><!><!>";
const $walks = "b%b%c";
const $setup = [[["PatchAwaitBody:#text/0", "__tests__/template.marko/shell#0"], ["PatchAwaitBody:#text/1", "__tests__/template.marko/shell#1"]]];
_shells({
	"__tests__/template.marko/shell#1": [[
		[],
		[],
		["#childScope/0>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$1)};${$template$1}`],
	"__tests__/template.marko/shell#0": [[
		[],
		[],
		["#childScope/0>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$1)};${$template$1}`],
	"__tests__/template.marko": [$setup, ";b%b%;<!><!><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_first = _updates_from($scope0_reason, 0), $uf__input_second = _updates_from($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_await($scope0_id, "#text/0", input.first, (a) => {
		const $scope1_id = _scope_id();
		_set_scope_reason($uf__input_first << 3 | $uf__input_first << 5);
		const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
		tagged_default({
			id: "a",
			tag: a.tag
		});
		_patch_child_end();
		_scope($scope1_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/template.marko", "1:2");
	}, 1, 0, 1, $scope0_reason, 0);
	_await($scope0_id, "#text/1", input.second, (b) => {
		const $scope2_id = _scope_id();
		_set_scope_reason($uf__input_second << 3 | $uf__input_second << 5);
		const $childScope2 = _peek_scope_id($scope2_id, "#childScope/0", 1);
		tagged_default({
			id: "b",
			tag: b.tag
		});
		_patch_child_end();
		_scope($scope2_id, { "#childScope/0": _existing_scope($childScope2) }, "__tests__/template.marko", "2:2");
	}, 1, 0, 1, $scope0_reason, 1);
}, 1);
