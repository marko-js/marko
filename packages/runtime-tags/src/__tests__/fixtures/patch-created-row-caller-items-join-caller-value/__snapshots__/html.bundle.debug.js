// tags/child.marko
const $template$1 = "<!><!><!><button class=t>t</button>";
const $walks$1 = "b%b%b b";
const $setup$1 = [[], ["__tests__/tags/child.marko/effect#0"]];
_shells({
	"__tests__/tags/child.marko": "__tests__/tags/child.marko !__tests__/tags/child.marko/effect#0;b%b%b ;<!><!><!><button class=t>t</button>",
	"__tests__/tags/child.marko/shell#3": "__tests__/tags/child.marko/shell#3;D ;<p> </p>"
});
var child_default = _template("__tests__/tags/child.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_b = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let open = true;
	_if(() => {
		if (open) {
			const $scope1_id = _scope_id();
			_html(`<i>${_text_mark($scope1_id, "#text/0", input.b, _write_guard($scope0_reason, 1))}</i>`);
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "__tests__/tags/child.marko/setup/input_b#2");
			_scope($scope1_id, {}, "__tests__/tags/child.marko", "2:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, 1, 0, 0, 1);
	_for_of(input.items, (item) => {
		const $scope2_id = _scope_id(), $fg__input_items = _filled_guard($scope0_reason, 2);
		$fg__input_items && _unfilled_if($scope0_reason, 1) && _patch_write($scope2_id, "PatchMarkedWrite:item", item, !_server_guard($scope0_reason, 2));
		const d = input.b + item;
		_html(`<p>${_text_mark($scope2_id, "#text/0", d, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</p>`);
		_patch_render($scope2_id, "__tests__/tags/child.marko/setup/input_b+item#5", ((_filled_guard($scope0_reason, 1) ? " ^input_b" : "") + ($fg__input_items ? " item" : "")).slice(1), $scope0_reason, 0);
		_scope($scope2_id, {
			item: _write_if($scope0_reason, 1) && _unfilled_if($scope0_reason, 0) && item,
			_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id)
		}, "__tests__/tags/child.marko", "5:2", { item: "5:6" });
	}, 0, $scope0_id, "#text/1", 1, 1, 1, 0, 0, "__tests__/tags/child.marko/shell#3", $scope0_reason, 2);
	_html(`<button class=t>t</button>${_el_mark($scope0_id, "#button/2")}`);
	_script($scope0_id, "__tests__/tags/child.marko/effect#0");
	$fg__input_b && _patch_render($scope0_id, "__tests__/tags/child.marko/setup/input_b#2", "input_b");
	$fg__input_b && _client_guard($scope0_reason, 2) && _patch_render($scope0_id, "__tests__/tags/child.marko/setup/input_b#4", "input_b");
	_patch_let($scope0_id, "__tests__/tags/child.marko/fill/open#1", open);
	_scope($scope0_id, {
		input_b: input.b,
		open
	}, "__tests__/tags/child.marko", 0, {
		input_b: ["input.b"],
		open: "1:6"
	}) || $fg__input_b && _patch_write($scope0_id, "PatchMarkedWrite:input_b", input.b, !_server_guard($scope0_reason, 1));
});

// template.marko
const $template = "<!><!><button class=l>l</button><button class=bb>b</button>";
const $walks = "b%b b b";
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0;b%b b ;<!><!><button class=l>l</button><button class=bb>b</button>",
	"__tests__/template.marko/shell#3": [[
		["__tests__/template.marko/setup/list#4", "__tests__/template.marko/setup/b#5"],
		[],
		["#childScope/0>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&`)($walks$1)};${/*@__PURE__*/ ((_w0) => `<!>${_w0}`)($template$1)}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let list = ["p", "q"];
	let b = "m";
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(42);
			const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
			child_default({
				b,
				items: list
			});
			_patch_child_end();
			_scope($scope1_id, {
				_: _scope_with_id($scope0_id),
				"#childScope/0": _existing_scope($childScope)
			}, "__tests__/template.marko", "3:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/template.marko/shell#3"], $scope0_reason, 0);
	_html(`<button class=l>l</button>${_el_mark($scope0_id, "#button/1")}<button class=bb>b</button>${_el_mark($scope0_id, "#button/2")}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/list#1", list);
	_patch_let($scope0_id, "__tests__/template.marko/fill/b#2", b);
	_scope($scope0_id, {
		list,
		b
	}, "__tests__/template.marko", 0, {
		list: "1:6",
		b: "2:6"
	});
}, 1);
