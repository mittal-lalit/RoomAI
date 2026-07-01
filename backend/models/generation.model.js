module.exports = (sequelize, DataTypes) => {
  const Generation = sequelize.define(
    'Generation',
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      project_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      style_name: {
        type: DataTypes.STRING(60),
        allowNull: false,
      },
      generated_image_url: {
        type: DataTypes.STRING(500),
        allowNull: true, // filled once AI job completes
      },
      color_palette: {
        type: DataTypes.JSON,
        allowNull: true, // [{ name: 'Clay Dusk', hex: '#C76B4A' }, ...]
      },
      shopping_suggestions: {
        type: DataTypes.JSON,
        allowNull: true, // [{ category: 'Sofa', description: '...' }, ...]
      },
      status: {
        type: DataTypes.ENUM('pending', 'processing', 'completed', 'failed'),
        allowNull: false,
        defaultValue: 'pending',
      },
    },
    {
      tableName: 'generations',
      underscored: true,
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
    }
  );

  return Generation;
};
