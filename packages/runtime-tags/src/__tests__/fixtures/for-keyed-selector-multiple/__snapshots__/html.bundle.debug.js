// template.marko
const $class = [
	"",
	" class=sel",
	" class=hov",
	" class=\"sel hov\""
];
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let $rendered;
	let selected = 1;
	let hovered = 2;
	let rows = [
		{
			id: 1,
			label: "a"
		},
		{
			id: 2,
			label: "b"
		},
		{
			id: 3,
			label: "c"
		}
	];
	_html(`<button class=select>select</button>${_el_mark($scope0_id, "#button/0")}<button class=hover>hover</button>${_el_mark($scope0_id, "#button/1")}<ul>`);
	_for_of(rows, (row) => {
		const $scope1_id = _scope_id();
		$rendered = 1;
		_html(`<li${$class[(selected === row.id ? 1 : 0) + (hovered === row.id ? 2 : 0)]}>${_escape(row.label)}</li>${_el_mark($scope1_id, "#li/0")}`);
		_scope($scope1_id, {
			"#LoopKey": row?.id,
			_: _scope_with_id($scope0_id)
		}, "__tests__/template.marko", "7:4", { "#LoopKey": ["row.id", "7:8"] });
	}, "id", $scope0_id, "#ul/2", 1, 0, 0, 0, 1);
	_html("</ul>");
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, {
		selected: $rendered && selected,
		hovered: $rendered && hovered
	}, "__tests__/template.marko", 0, {
		selected: "1:6",
		hovered: "2:6"
	});
}, 1);
