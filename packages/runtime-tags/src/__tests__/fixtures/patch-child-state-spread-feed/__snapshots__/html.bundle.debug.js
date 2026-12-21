// tags/tabs/index.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = [[]];
_shells({
	"__tests__/tags/tabs/index.marko": "__tests__/tags/tabs/index.marko;b%;<!><!><!>",
	"__tests__/tags/tabs/index.marko/shell#0": "__tests__/tags/tabs/index.marko/shell#0;Db%;<div>a <!></div>",
	"__tests__/tags/tabs/index.marko/shell#2": "__tests__/tags/tabs/index.marko/shell#2,<span>b</span>"
});
var tabs_default = _template("__tests__/tags/tabs/index.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_tab = _write_if($scope0_reason, 0), $ui__input_tab = _unfilled_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.tab) {
			const $scope1_id = _scope_id();
			_html(`<div>a ${_text_mark($scope1_id, "#text/0", input.tab.on, _write_guard($scope0_reason, 1) * 2, $scope0_reason, 1)}</div>`);
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "__tests__/tags/tabs/index.marko/setup/input_tab_on#1");
			_scope($scope1_id, { _: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id) }, "__tests__/tags/tabs/index.marko", "1:2");
			return 0;
		} else {
			const $scope2_id = _scope_id();
			_html("<span>b</span>");
			$wi__input_tab && _scope($scope2_id, {}, "__tests__/tags/tabs/index.marko", "4:2");
			return 1;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/tags/tabs/index.marko/shell#0", "__tests__/tags/tabs/index.marko/shell#2"], $scope0_reason, 0);
	_filled_guard($scope0_reason, 1) && $ui__input_tab && _patch_write($scope0_id, "PatchWrite:input_tab_on", input.tab?.on, 1);
	_scope($scope0_id, { input_tab_on: $wi__input_tab && ($ui__input_tab || _unfilled_if($scope0_reason, 1)) && input.tab?.on }, "__tests__/tags/tabs/index.marko", 0, { input_tab_on: ["input.tab.on"] });
});

// template.marko
const $template = "<main><!><button class=flip>f</button><button class=toggle>t</button></main>";
const $walks = "D%b b l";
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0;D%b b ;<main><!><button class=flip>f</button><button class=toggle>t</button></main>" });
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let show = true;
	let on = false;
	const o = { on };
	_html("<main>");
	_if(() => {
		if (show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(10);
			const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
			tabs_default({ tab: attrTag({ ...{ on } }) });
			_patch_child_end();
			_set_scope_reason(10);
			const $childScope2 = _peek_scope_id($scope1_id, "#childScope/1", 1);
			tabs_default({ tab: attrTag({ ...o }) });
			_patch_child_end();
			_set_scope_reason(10);
			const $childScope3 = _peek_scope_id($scope1_id, "#childScope/2", 2);
			tabs_default({ tab: { on } });
			_patch_child_end();
			_scope($scope1_id, {
				"#childScope/0": _existing_scope($childScope),
				"#childScope/1": _existing_scope($childScope2),
				"#childScope/2": _existing_scope($childScope3)
			}, "__tests__/template.marko", "5:4");
			return 0;
		}
	}, $scope0_id, "#text/0");
	_html(`<button class=flip>f</button>${_el_mark($scope0_id, "#button/1")}<button class=toggle>t</button>${_el_mark($scope0_id, "#button/2")}</main>`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/show#1", show);
	_patch_let($scope0_id, "__tests__/template.marko/fill/on#2", on);
	_scope($scope0_id, {
		show,
		on,
		o
	}, "__tests__/template.marko", 0, {
		show: "1:6",
		on: "2:6",
		o: "3:8"
	});
}, 1);
