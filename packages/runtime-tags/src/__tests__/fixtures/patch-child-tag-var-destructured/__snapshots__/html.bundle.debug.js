// tags/counter/index.marko
const $template$1 = "<span>box <!></span>";
const $walks$1 = "Db%l";
const $setup$1 = [[]];
_shells({ "__tests__/tags/counter/index.marko": "^__tests__/tags/counter/index.marko !;Db%;<span>box <!></span>" });
_stateful_return("__tests__/tags/counter/index.marko");
var counter_default = _template("__tests__/tags/counter/index.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let count = 1;
	_html(`<span>box ${_text_mark($scope0_id, "#text/0", count, 2)}</span>`);
	const $return = {
		value: count,
		valueChange: _resume_scoped(function(v) {
			count = v;
		}, "__tests__/tags/counter/index.marko/fn/$_return#0", $scope0_id)
	};
	_patch_let($scope0_id, "__tests__/tags/counter/index.marko/fill/count#1", count);
	_scope($scope0_id, {}, "__tests__/tags/counter/index.marko", 0);
	return $return;
});

// template.marko
const $template = "<main><!><button class=toggle>t</button></main>";
const $walks = "D%b l";
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0;D%b ;<main><!><button class=toggle>t</button></main>" });
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let show = true;
	_html("<main>");
	_if(() => {
		if (show) {
			const $scope1_id = _scope_id();
			const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
			let { valueChange: $valueChange, value } = counter_default({});
			_var($scope1_id, "#scopeOffset/1", $childScope, "__tests__/template.marko/var/$pattern#1");
			_patch_child_end();
			_html(`<p>${_text_mark($scope1_id, "#text/2", value)}</p><button class=reset>r</button>${_el_mark($scope1_id, "#button/3")}`);
			_script($scope1_id, "__tests__/template.marko/effect/$valueChange#2");
			_scope($scope1_id, {
				$valueChange,
				"#childScope/0": _existing_scope($childScope)
			}, "__tests__/template.marko", "3:4", { $valueChange: "6:31" });
			return 0;
		}
	}, $scope0_id, "#text/0");
	_html(`<button class=toggle>t</button>${_el_mark($scope0_id, "#button/1")}</main>`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/show#3", show);
	_scope($scope0_id, { show }, "__tests__/template.marko", 0, { show: "1:6" });
}, 1);
