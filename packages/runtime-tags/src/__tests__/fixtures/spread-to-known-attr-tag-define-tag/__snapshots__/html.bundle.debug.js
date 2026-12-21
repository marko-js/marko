// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const Child = { content: _content("__tests__/template.marko/content#0", (input) => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		_html(`<select${_attr_class(input.class)}>`);
		_for_of(input.option, (option) => {
			const $scope3_id = _scope_id();
			_html("<option");
			_attrs_content(option, "#option/0", $scope3_id, "option");
			_html(`</option>${_el_mark($scope3_id, "#option/0")}`);
			_script($scope3_id, "__tests__/template.marko/effect/option#2");
			_scope($scope3_id, {}, "__tests__/template.marko", "3:6", { "EventAttributes:#option/0": ["...option", "4:18"] });
		}, 0, $scope1_id, "#select/0", 0, 0, 0, "</select>", 1);
	}, $scope0_id) };
	const Wrap = { content: _content("__tests__/template.marko/content#1", ({ class: _class, ...rest }) => {
		const $scope2_id = _scope_id();
		const $scope2_reason = _scope_reason();
		_set_scope_reason(0);
		Child.content({
			class: _class,
			...rest
		});
	}, $scope0_id) };
	Wrap.content({
		class: "foo",
		option: attrTags(attrTags(attrTag({
			value: 1,
			content: _content("__tests__/template.marko/content#3", () => {
				_scope_reason();
				const $scope4_id = _scope_id();
				_html("One");
			}, $scope0_id)
		}), {
			value: 2,
			content: _content("__tests__/template.marko/content#4", () => {
				_scope_reason();
				const $scope5_id = _scope_id();
				_html("Two");
			}, $scope0_id)
		}), {
			value: 3,
			content: _content("__tests__/template.marko/content#5", () => {
				_scope_reason();
				const $scope6_id = _scope_id();
				_html("Three");
			}, $scope0_id)
		})
	});
}, 1);
