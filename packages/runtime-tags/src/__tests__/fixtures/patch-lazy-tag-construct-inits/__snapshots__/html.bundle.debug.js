// child.marko
const $template$1 = "<button>+</button><!><!>";
const $walks$1 = " b%c";
const $setup$1 = [[], ["__tests__/child.marko/effect#0"]];
_shells({
	"__tests__/child.marko": "__tests__/child.marko !__tests__/child.marko/effect#0; b%;<button>+</button><!><!>",
	"__tests__/child.marko/shell#2": "__tests__/child.marko/shell#2 __tests__/child.marko/setup/count+i#4;D%c%;<span><!>:<!></span>"
});
var child_default = _template("__tests__/child.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let count = 0;
	_html(`<button>+</button>${_el_mark($scope0_id, "#button/0")}`);
	_for_of([1, 2], (i) => {
		const $scope1_id = _scope_id();
		_html(`<span>${_text_mark($scope1_id, "#text/0", input.label, _write_guard($scope0_reason, 0), $scope0_reason, 0)}:${_text_mark($scope1_id, "#text/1", count + i, 2)}</span>`);
		_patch_write($scope1_id, "PatchWrite:i", i, 1);
		_client_guard($scope0_reason, 0) && _patch_render($scope1_id, "__tests__/child.marko/setup/input_label#3");
		_scope($scope1_id, {
			i,
			_: _scope_with_id($scope0_id)
		}, "__tests__/child.marko", "3:2", { i: "3:6" });
	}, 0, $scope0_id, "#text/1", 1, 1, 1, 0, 0, "__tests__/child.marko/shell#2", 0, 0);
	_script($scope0_id, "__tests__/child.marko/effect#0");
	_patch_let($scope0_id, "__tests__/child.marko/fill/count#1", count);
	_scope($scope0_id, { count }, "__tests__/child.marko", 0, { count: "1:6" });
});

// template.marko
const $template = "<button class=n> </button><main></main><p> </p>";
const $walks = " D l bD l";
const $Child_withLoadAssets = withLoadAssets(() => child_default, "__tests__/child.marko", flush, "ready:__tests__/child.marko");
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0; D l bD ;<button class=n> </button><main></main><p> </p>",
	"__tests__/template.marko/shell#2": [[
		[],
		[],
		["#childScope/1>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `b%b/${_w0}&b`)($walks$1)};${/*@__PURE__*/ ((_w0) => `<!><!>${_w0}<!>`)($template$1)}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_show = _write_guard($scope0_reason, 0), $ui__input_show = _unfilled_if($scope0_reason, 0), $fg__input_label = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let n = 0;
	_html(`<button class=n>${_text_mark($scope0_id, "#text/1", n)}</button>${_el_mark($scope0_id, "#button/0")}<main>`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(_updates_from($scope0_reason, 1) << 1);
			const $childScope = _peek_scope_id($scope1_id, "#childScope/1", 0);
			$Child_withLoadAssets({ label: input.label });
			_patch_child_end();
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "__tests__/template.marko/setup/input_label#3");
			_scope($scope1_id, {
				_: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id),
				"#childScope/1": _existing_scope($childScope)
			}, "__tests__/template.marko", "6:4");
			return 0;
		}
	}, $scope0_id, "#main/2", 1, $wg__input_show, 1, 0, 0, ["__tests__/template.marko/shell#2"], $scope0_reason, 0);
	_html(`</main>${_el_mark($scope0_id, "#main/2", $wg__input_show)}<p>${_text_mark($scope0_id, "#text/3", input.label, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</p>`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	$fg__input_label && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "__tests__/template.marko/setup/input_label#3", "input_label");
	_patch_let($scope0_id, "__tests__/template.marko/fill/n#1", n);
	_scope($scope0_id, {
		input_label: _write_if($scope0_reason, 0) && ($ui__input_show || _unfilled_if($scope0_reason, 1)) && input.label,
		n
	}, "__tests__/template.marko", 0, {
		input_label: ["input.label"],
		n: "3:6"
	}) || $fg__input_label && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 1));
}, 1);
