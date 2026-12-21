// tags/show-await.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = [[["PatchAwaitBody:#text/0", "__tests__/tags/show-await.marko/shell#0"]]];
_shells({
	"__tests__/tags/show-await.marko/shell#0": "__tests__/tags/show-await.marko/shell#0;D ;<p> </p>",
	"__tests__/tags/show-await.marko": [$setup$1, ";b%;<!><!><!>"]
});
var show_await_default = _template("__tests__/tags/show-await.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_await($scope0_id, "#text/0", input.promise, (x) => {
		const $scope1_id = _scope_id();
		_html(`<p>${_text_mark($scope1_id, "#text/0", x, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</p>`);
		_scope($scope1_id, {}, "__tests__/tags/show-await.marko", "1:2");
	}, 1, 0, 1, $scope0_reason, 0);
});

// template.marko
const $template = "<button class=open>wait</button><button class=replace>replace</button><button class=settle>settle</button><!><!>";
const $walks = " b b b%c";
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0; b b b%;<button class=open>wait</button><button class=replace>replace</button><button class=settle>settle</button><!><!>",
	"__tests__/template.marko/shell#3": [[
		["__tests__/template.marko/setup/value#4"],
		[],
		["#childScope/0>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c")};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1)}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let value = input.promise;
	let settle = void 0;
	_html(`<button class=open>wait</button>${_el_mark($scope0_id, "#button/0")}<button class=replace>replace</button>${_el_mark($scope0_id, "#button/1")}<button class=settle>settle</button>${_el_mark($scope0_id, "#button/2")}`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(2);
			const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
			show_await_default({ promise: value });
			_patch_child_end();
			_scope($scope1_id, {
				_: _scope_with_id($scope0_id),
				"#childScope/0": _existing_scope($childScope)
			}, "__tests__/template.marko", "6:2");
			return 0;
		}
	}, $scope0_id, "#text/3", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["__tests__/template.marko/shell#3"], $scope0_reason, 1);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "__tests__/template.marko/fill/value#1", value);
	_patch_let($scope0_id, "__tests__/template.marko/fill/settle#2", settle);
	_scope($scope0_id, {
		value: _write_if($scope0_reason, 1) && value,
		settle
	}, "__tests__/template.marko", 0, {
		value: "1:6",
		settle: "2:6"
	});
}, 1);
