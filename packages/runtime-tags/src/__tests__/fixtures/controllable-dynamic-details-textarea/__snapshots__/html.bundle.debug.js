// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $text__closures = new Set();
	let open = false;
	let text = "first";
	const detailsTag = "details";
	const textareaTag = "textarea";
	_dynamic_tag($scope0_id, "#text/0", detailsTag, {
		open,
		openChange: _resume_scoped(function(next) {
			open = next;
		}, "__tests__/template.marko/fn/$openChange#0", $scope0_id)
	}, _content("__tests__/template.marko/content#2", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_html("<summary>toggle</summary>");
		_dynamic_tag($scope1_id, "#text/0", textareaTag, {
			value: text,
			valueChange: _resume_scoped(function(next) {
				text = next;
			}, "__tests__/template.marko/fn/$valueChange#1", $scope1_id)
		});
		_subscribe($text__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "5:4"), "__tests__/template.marko/subscribe/text#3");
	}, $scope0_id));
	_html(`<output>${_text_mark($scope0_id, "#text/1", open ? "open" : "closed")}/${_text_mark($scope0_id, "#text/2", text, 2)}</output>`);
	_scope($scope0_id, {
		text,
		detailsTag,
		textareaTag,
		"ClosureScopes:text/8": $text__closures
	}, "__tests__/template.marko", 0, {
		text: "2:6",
		detailsTag: "3:8",
		textareaTag: "4:8"
	});
}, 1);
