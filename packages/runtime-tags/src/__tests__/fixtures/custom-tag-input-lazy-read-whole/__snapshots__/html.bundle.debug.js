// tags/spread-attr-tag.marko
var spread_attr_tag_default = _template("__tests__/tags/spread-attr-tag.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html("<button class=inc");
	_attrs_partial_content(input.button, { class: 1 }, "#button/0", $scope0_id, "button");
	_html(`</button>${_el_mark($scope0_id, "#button/0")}`);
	_script($scope0_id, "__tests__/tags/spread-attr-tag.marko/effect/input_button#0");
	_scope($scope0_id, {}, "__tests__/tags/spread-attr-tag.marko", 0, { "EventAttributes:#button/0": ["...input.button", "1:16"] });
});

// tags/spread-input.marko
var spread_input_default = _template("__tests__/tags/spread-input.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html("<button class=dec");
	_attrs_partial_content(input, { class: 1 }, "#button/0", $scope0_id, "button");
	_html(`</button>${_el_mark($scope0_id, "#button/0")}`);
	_script($scope0_id, "__tests__/tags/spread-input.marko/effect/input#0");
	_scope($scope0_id, {}, "__tests__/tags/spread-input.marko", 0, { "EventAttributes:#button/0": ["...input", "1:16"] });
});

// tags/run-menu.marko
var run_menu_default = _template("__tests__/tags/run-menu.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html(`<button class=run>run</button>${_el_mark($scope0_id, "#button/0")}`);
	_script($scope0_id, "__tests__/tags/run-menu.marko/effect#0");
	_scope($scope0_id, { input_menu: input.menu }, "__tests__/tags/run-menu.marko", 0, { input_menu: ["input.menu"] });
});

// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $count__closures = new Set();
	let count = 0;
	spread_attr_tag_default({ button: attrTag({
		onClick: _resume_scoped(function() {
			count++;
		}, "__tests__/template.marko/fn/$onClick#0", $scope0_id),
		content: _content("__tests__/template.marko/content#3", () => {
			_scope_reason();
			const $scope1_id = _scope_id();
			_html(_text_mark($scope1_id, "#text/0", count));
			_subscribe($count__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "5:4"), "__tests__/template.marko/subscribe/count#4");
		}, $scope0_id)
	}) });
	spread_input_default({
		onClick: _resume_scoped(function() {
			count--;
		}, "__tests__/template.marko/fn/$onClick2#1", $scope0_id),
		content: _content("__tests__/template.marko/content#5", () => {
			_scope_reason();
			const $scope2_id = _scope_id();
			_html(_text_mark($scope2_id, "#text/0", count));
			_subscribe($count__closures, _scope($scope2_id, {
				_: _scope_with_id($scope0_id),
				"ClosureSignalIndex:count/4": 1
			}, "__tests__/template.marko", "7:2"), "__tests__/template.marko/subscribe/count#6");
		}, $scope0_id)
	});
	run_menu_default({ menu: attrTag({ item: attrTag({ run: _resume_scoped(function() {
		count += 10;
	}, "__tests__/template.marko/fn/$run#2", $scope0_id) }) }) });
	_scope($scope0_id, {
		count,
		"ClosureScopes:count/4": $count__closures
	}, "__tests__/template.marko", 0, { count: "3:6" });
	_resume_branch($scope0_id);
}, 1);
