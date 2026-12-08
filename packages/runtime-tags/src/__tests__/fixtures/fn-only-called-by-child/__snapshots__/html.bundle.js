// tags/reader.marko
var reader_default = _template("b", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const r = input.onRead();
	_html(`<button class=call>call</button>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "b0");
	_scope($scope0_id, { e: r });
});

// template.marko
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const get = () => "v:" + input.title;
	_html("<output id=out></output>");
	const $childScope = _peek_scope_id();
	reader_default({ onRead: get });
	_write_if($scope0_reason, 0) && _scope($scope0_id, { a: _existing_scope($childScope) });
}, 1);
